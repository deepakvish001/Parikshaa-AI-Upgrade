import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:]
    mod = 1000000007
    states = {0: (1, 0, 0)}
    for x in a:
        new = dict(states)
        for loud, (c, s, q) in states.items():
            key, add = (x, (c, s + c, q + 2 * s + c)) if x >= loud else (loud, (c, s, q))
            old = new.get(key, (0, 0, 0))
            new[key] = tuple((u + v) % mod for u, v in zip(old, add))
        states = new
    print(sum(v[2] for v in states.values()) % mod)


main()
