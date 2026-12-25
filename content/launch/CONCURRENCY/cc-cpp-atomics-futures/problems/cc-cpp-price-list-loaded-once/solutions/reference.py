import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t = data[0], data[1]
    price = data[2:2 + n]
    fails = data[2 + n:2 + 2 * n]
    i = 2 + 2 * n
    loaded, calls = set(), 0
    for _ in range(t):
        k = data[i]
        ask = data[i + 1:i + 1 + k]
        i += 1 + k
        if k == 0:
            loaded = set()
            continue
        total = errors = 0
        for s in sorted(set(ask)):
            c = ask.count(s)
            if s not in loaded:
                bad = min(c, fails[s])
                fails[s] -= bad
                calls += bad
                errors += bad
                c -= bad
                if c:
                    calls += 1
                    loaded.add(s)
            total += c * price[s]
        print(total, errors, calls)


main()
