import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, c = data[:3]
    b = [v - c for v in data[3:3 + n]]
    total = sum(b)
    out = []
    for i in range(q):
        j, x = data[3 + n + 2 * i:5 + n + 2 * i]
        total += x - c - b[j - 1]
        b[j - 1] = x - c
        if total > 0:
            out.append(-1)
            continue
        hi = lo = best = worst = 0
        for v in b:
            hi = max(0, hi + v)
            lo = min(0, lo + v)
            best = max(best, hi)
            worst = min(worst, lo)
        out.append((max(best, total - worst) + c - 1) // c)
    print("\n".join(map(str, out)))

main()
