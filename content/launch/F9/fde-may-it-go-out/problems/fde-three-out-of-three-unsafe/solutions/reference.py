import json


def settle(kinds, need, floor):
    out = {}
    for kind, (right, of) in kinds.items():
        total = max(need, of)
        must = (floor * total + 99) // 100
        to_pass = must - right
        to_fail = total - must + 1 - (of - right)
        if to_pass <= 0:
            out[kind] = ["passes", 0]
        elif to_fail <= 0:
            out[kind] = ["fails", 0]
        else:
            out[kind] = ["cannot say", min(to_pass, to_fail)]
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["kinds"], case["need"], case["floor"]), sort_keys=True))


main()
