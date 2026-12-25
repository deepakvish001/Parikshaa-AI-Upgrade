import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    m, k, r = next(it), next(it), next(it)
    slips = []
    for _ in range(k):
        need = [next(it) for _ in range(next(it))]
        slips.append((need, next(it), next(it)))
    apart = any(not set(slips[i][0]) & set(slips[j][0]) for i in range(k) for j in range(i + 1, k))
    print("together", "yes" if apart else "none")
    use = [0] * m
    for i, (need, minutes, burns) in enumerate(slips):
        print("cook", i + 1, "done", 0 if burns else r, "burnt", r if burns else 0)
        for v in need:
            use[v] += minutes * r
    print("use", *use)
    print("faults 0")
    print("left 0")


main()
