import json
from urllib.parse import quote


def hide_secrets(settings, lines):
    forms = set()
    for name, value in settings.items():
        if any(word in name for word in ("password", "secret", "token", "key")) and value:
            forms |= {value, quote(value, safe="")}
    clean = []
    for line in lines:
        marked = [False] * len(line)
        for form in forms:
            at = line.find(form)
            while at != -1:
                marked[at:at + len(form)] = [True] * len(form)
                at = line.find(form, at + 1)
        out = []
        for i, letter in enumerate(line):
            if not marked[i]:
                out.append(letter)
            elif i == 0 or not marked[i - 1]:
                out.append("***")
        clean.append("".join(out))
    return clean


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(hide_secrets(case["settings"], case["lines"])))


main()
