import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[:3]
    k, c = data[3:3 + m], sorted(data[3 + m:])
    mod = 10**9 + 7
    # state: (camels that have chosen, camels still walking)
    ways = {(0, 0): 1}
    for v in range(m):
        after = {}
        must = sum(x <= v + 1 for x in c)
        for (done, walking), w in ways.items():
            c_free = n - done
            pick = 1
            for x in range(c_free + 1):
                if done + x >= must:
                    key = (done + x, max(0, walking + x - k[v]))
                    after[key] = (after.get(key, 0) + w * pick) % mod
                pick = pick * (c_free - x) // (x + 1)
        ways = after
    print(sum(w for (done, walking), w in ways.items() if done == n and walking == r) % mod)


main()
