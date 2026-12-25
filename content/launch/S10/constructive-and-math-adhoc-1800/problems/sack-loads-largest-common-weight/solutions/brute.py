import sys


def main():
    w, k, lo, hi = map(int, sys.stdin.read().split())
    for g in range(hi, 0, -1):
        sizes = [s for s in range(lo, hi + 1) if s % g == 0]
        layers = [{0}]
        for _ in range(k):
            layers.append({t + s for t in layers[-1] for s in sizes if t + s <= w})
        if w in layers[k]:
            left, out = w, []
            for i in range(k, 0, -1):
                for s in sizes:
                    if left - s in layers[i - 1]:
                        out.append(s)
                        left -= s
                        break
            print(g)
            print(*out)
            return
    print(-1)


main()
