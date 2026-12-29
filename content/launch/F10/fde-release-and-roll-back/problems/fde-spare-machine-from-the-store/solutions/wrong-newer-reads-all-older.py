import json


def choose_format(server, machines, away_days):
    def understands(m, f):
        return f <= max(m["reads"], default=0) and (m["fallback"] is None or f <= max(m["fallback"], default=0))

    counted = [m for m in machines if m["seen"] <= away_days]
    write, held_back = None, []
    for f in sorted(server, reverse=True):
        names = sorted(m["name"] for m in counted if not understands(m, f))
        if not names:
            write = f
            break
        held_back.append([f, names])
    before_return = []
    if write is not None:
        before_return = sorted(m["name"] for m in machines if m["seen"] > away_days and not understands(m, write))
    return {"write": write, "held_back": held_back, "before_return": before_return}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(choose_format(case["server"], case["machines"], case["away_days"]), sort_keys=True))


main()
