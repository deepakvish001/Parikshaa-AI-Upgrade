import json


def payouts(text, layout):
    width = max(last for _, _, last, _ in layout)
    out = []
    for line in text.replace("\r\n", "\n").split("\n"):
        if line[:1] != "D":
            continue
        at = {i: ch for i, ch in enumerate(line.ljust(width), 1)}
        one = {}
        for name, first, last, kind in layout:
            piece = ""
            for i in range(first, last + 1):
                piece += at[i]
            piece = piece.strip(" ")
            if kind == "paise":
                digits = [int(ch) for ch in piece if ch != "-"]
                value = 0
                for one_digit in digits:
                    value = value * 10 + one_digit
                piece = None if not digits else -value if "-" in piece else value
            one[name] = piece
        out.append(one)
    return out


for _ in range(int(input())):
    case = json.loads(input())
    print(json.dumps(payouts(case["text"], case["layout"]), sort_keys=True))
