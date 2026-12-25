import sys


def main():
    s = sys.stdin.read().strip()
    balance = worst = 0
    for c in s:
        step = 1 if c == "L" else -1 if c == "R" else (-1 if balance > 0 else 1)
        balance += step
        worst = max(worst, abs(balance))
    print(worst)
    return
    free = []
    best = len(s)
    for mask in range(1 << len(free)):
        t = list(s)
        for j, i in enumerate(free):
            t[i] = "L" if mask >> j & 1 else "R"
        balance = worst = 0
        for c in t:
            balance += 1 if c == "L" else -1
            worst = max(worst, abs(balance))
        best = min(best, worst)
    print(best)


main()
