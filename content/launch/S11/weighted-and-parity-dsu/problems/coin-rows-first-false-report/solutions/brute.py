import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    group = list(range(n + 1))
    value = [0] * (n + 1)
    pos = 2
    bad = 0
    for line in range(1, q + 1):
        kind, a, b = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        if kind == 2:
            print(value[b] - value[a] if group[a] == group[b] else "?")
            continue
        length, d = int(data[pos]), int(data[pos + 1])
        pos += 2
        for i in range(length):
            u, v = a + i, b + i
            if group[u] == group[v]:
                if value[v] - value[u] != d:
                    bad = line
                    break
                continue
            old = group[v]
            move = value[u] + d - value[v]
            for c in range(1, n + 1):
                if group[c] == old:
                    group[c] = group[u]
                    value[c] += move
        if bad:
            break
    print(bad)


main()
