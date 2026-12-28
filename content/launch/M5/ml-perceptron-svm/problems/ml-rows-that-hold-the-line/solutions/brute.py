import sys


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        n, d = map(int, read().split())
        rows = [list(map(float, read().split())) for _ in range(n)]
        w = [sum(r[d + 1] * r[d] * r[j] for r in rows) for j in range(d)]
        plain = [sum(a * b for a, b in zip(w, r)) for r in rows]
        state = ["idle" if r[d + 1] < 1e-7 else "full" if r[d + 1] > r[d + 2] - 1e-7 else "free" for r in rows]
        own = [(1 - r[d] * p) / r[d] for r, p in zip(rows, plain)]
        free = [v for v, s in zip(own, state) if s == "free"]
        if free:
            b = sum(free) / len(free)
        else:
            good = []
            for v in own:
                fine = True
                for r, p, s in zip(rows, plain, state):
                    margin = r[d] * (p + v)
                    if (s == "idle" and margin < 1 - 1e-10) or (s == "full" and margin > 1 + 1e-10):
                        fine = False
                        break
                if fine:
                    good.append(v)
            b = (min(good) + max(good)) / 2
        kinds = []
        for r, p, s in zip(rows, plain, state):
            if s == "full":
                kinds.append(2 if r[d] * (p + b) > 0 else 3)
            else:
                kinds.append(0 if s == "idle" else 1)
        print(" ".join("%.9f" % (v + 0.0) for v in [b] + w))
        print(" ".join(map(str, kinds)))


main()
