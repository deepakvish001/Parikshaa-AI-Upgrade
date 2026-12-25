import sys


def main():
    s = sys.stdin.read().strip()
    free = [i for i, c in enumerate(s) if c == "?"]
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
