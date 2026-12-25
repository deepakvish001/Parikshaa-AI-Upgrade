import sys


def main():
    log = sys.stdin.read().split()[0]
    big = 10**9
    best = {"in": 0, "out": 1}
    for ch in log:
        after = {"in": big, "out": big}
        for place, cost in best.items():
            need = "out" if ch == "I" else "in"
            add = 0 if place == need else 1
            there = "in" if ch == "I" else "out"
            after[there] = min(after[there], cost + add)
        after["out"] = min(after["out"], after["in"] + 1)
        after["in"] = min(after["in"], after["out"] + 1)
        best = after
    print(best["in"])


main()
