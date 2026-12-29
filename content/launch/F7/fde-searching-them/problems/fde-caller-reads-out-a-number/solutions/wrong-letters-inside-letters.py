import json
import re


def by_number(question, circulars, offices):
    gap = r"[\s/.\-]+"
    pattern = re.compile(
        r"(?<![a-z0-9])(" + "|".join(offices) + ")" + gap + r"(\d{1,4})" + gap + r"(?:20)?(\d\d)(?![a-z0-9])",
        re.IGNORECASE,
    )

    def numbers(text):
        found = [f"{o.upper()}/{int(s)}/{y}" for o, s, y in pattern.findall(text)]
        return list(dict.fromkeys(found))

    asked = numbers(question)
    have = {c["number"] for c in circulars}
    return {
        "asked": asked,
        "own": [n for n in asked if n in have],
        "mentions": [c["number"] for c in circulars if c["number"] not in asked and any(
            n.replace("/", "") in re.sub(r"[^A-Z0-9]", "", c["text"].upper()) for n in asked)],
        "unknown": [n for n in asked if n not in have],
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = by_number(case["question"], case["circulars"], case["offices"])
        print(json.dumps(got, sort_keys=True))


main()
