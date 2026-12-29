import json


def take_out(call):
    names = set((call["name"] or "").lower().split())
    village = (call["village"] or "").lower()
    out = []
    for word in call["text"].split(" "):
        middle = word.strip(".,?!")
        digits = middle.replace("+", "").replace("-", "")
        new = middle
        if middle in (call["name"] or "").split():
            new = "[name]"
        elif middle and middle.lower() == village:
            new = "[village]"
        elif len(digits) >= 10 and digits.isdigit():
            new = "[number]"
        start = len(word) - len(word.lstrip(".,?!"))
        out.append(word[:start] + new + word[start + len(middle):])
    return " ".join(out)


def main():
    for _ in range(int(input())):
        print(json.dumps(take_out(json.loads(input()))))


main()
