import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    pairs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    band = [-1] * (n + 1)
    total = 0
    for s in range(1, n + 1):
        if band[s] >= 0:
            continue
        band[s] = 0
        count = [1, 0]
        changed = True
        while changed:
            changed = False
            for u, v in pairs:
                if band[u] >= 0 and band[v] < 0:
                    u, v = v, u
                if band[u] < 0 and band[v] >= 0:
                    band[u] = 1 - band[v]
                    count[band[u]] += 1
                    changed = True
        total += min(count)
    for u, v in pairs:
        if band[u] == band[v]:
            total = -1
    print(total)


main()
