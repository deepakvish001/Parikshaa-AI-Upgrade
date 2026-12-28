import sys


def share(rows):
    return sum(rows) / len(rows) if rows else None


def fair_gap(model, cond, right):
    n = len(model)
    raw = share([r for m, r in zip(model, right) if m == 0]) - share([r for m, r in zip(model, right) if m == 1])
    gaps, lows, highs = [], [], []
    for i in range(n):
        same = [j for j in range(n) if cond[j] == cond[i]]
        a = share([right[j] for j in same if model[j] == 0])
        b = share([right[j] for j in same if model[j] == 1])
        if a is not None and b is not None:
            gaps.append(a - b)
        ends = [x - y for x in ([0, 1] if a is None else [a]) for y in ([0, 1] if b is None else [b])]
        lows.append(min(ends))
        highs.append(max(ends))
    return raw, len(gaps) / n, share(gaps) or 0.0, share(lows), share(highs)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, c = int(data[at]), int(data[at + 1])
        at += 2
        rows = [[int(x) for x in data[at + i * (c + 2):at + (i + 1) * (c + 2)]] for i in range(n)]
        at += n * (c + 2)
        ans = fair_gap([r[0] for r in rows], [r[1:-1] for r in rows], [r[-1] for r in rows])
        print(" ".join("%.8f" % (x + 0.0) for x in ans))


main()
