import sys


def main():
    from itertools import product
    data = list(map(int, sys.stdin.read().split()))
    n, S = data[0], data[1]
    w, c = data[2:n + 2], data[n + 2:]
    best = None
    for plan in product("wc", repeat=n):
        if "ccc" in "".join(plan):
            continue
        cost = sum(w[i] if plan[i] == "w" else c[i] for i in range(n))
        cost += S * sum(plan[i] != plan[i - 1] for i in range(1, n))
        if best is None or cost < best:
            best = cost
    print(best)


main()
