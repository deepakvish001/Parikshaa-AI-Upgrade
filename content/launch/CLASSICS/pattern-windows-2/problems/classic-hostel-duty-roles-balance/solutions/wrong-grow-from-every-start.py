import sys


def main():
    roster = sys.stdin.read().split()[0]
    n = len(roster)
    limit = n // 4
    total = [roster.count(c) for c in "BPSF"]
    if max(total) <= limit:
        print(0)
        return
    best = n
    for start in range(n):
        out = list(total)
        for end in range(start, n):
            out["BPSF".index(roster[end])] -= 1
            if max(out) <= limit:
                best = min(best, end - start + 1)
                break
    print(best)


main()
