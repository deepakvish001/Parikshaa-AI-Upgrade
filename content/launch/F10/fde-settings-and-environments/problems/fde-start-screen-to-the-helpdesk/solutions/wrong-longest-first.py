import json
from urllib.parse import quote


def hide_secrets(settings, lines):
    forms = set()
    for name, value in settings.items():
        if name.endswith(("_password", "_secret", "_token", "_key")) and value:
            forms |= {value, quote(value, safe="")}
    clean = []
    for line in lines:
        for form in sorted(forms, key=len, reverse=True):
            line = line.replace(form, "***")
        clean.append(line)
    return clean


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(hide_secrets(case["settings"], case["lines"])))


main()
