import json

ALIKE = ["0OQ", "1Il", "5S", "8B", "2Z"]


def read_codes(text, codes):
    table = str.maketrans({sign: group[0] for group in ALIKE for sign in group})
    known, by_form = set(codes), {}
    for code in sorted(codes):
        by_form.setdefault(code.translate(table), []).append(code)
    out, ask = [], []
    for word in text.split(" "):
        core = word.strip(".,;:()")
        fits = by_form.get(core.translate(table), [])
        if core and core not in known and fits:
            if len(fits) == 1:
                word = word.replace(core, fits[0])
            elif [core, fits] not in ask:
                ask.append([core, fits])
        out.append(word)
    return {"text": " ".join(out), "ask": ask}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_codes(case["text"], case["codes"]), sort_keys=True))


main()
