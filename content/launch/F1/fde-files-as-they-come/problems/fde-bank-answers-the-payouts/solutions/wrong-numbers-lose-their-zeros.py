import json


def read_answer(text, layout):
    payouts = []
    for line in text.split("\n"):
        if not line.startswith("D"):
            continue
        payout = {}
        for name, first, last, kind in layout:
            value = line[first - 1:last].strip()
            if kind == "paise":
                if value == "":
                    value = None
                elif value.endswith("-"):
                    value = -int(value[:-1])
                else:
                    value = int(value)
            if kind == "text" and value.isdigit():
                value = str(int(value))
            payout[name] = value
        payouts.append(payout)
    return payouts


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_answer(case["text"], case["layout"]), sort_keys=True))


main()
