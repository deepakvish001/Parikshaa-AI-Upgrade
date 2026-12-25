import sys


def main():
    data = sys.stdin.read().split()
    r, c, k = int(data[0]), int(data[1]), int(data[2])
    n = r + c
    label = list(range(n))
    colour = [0] * n
    group = [[v] for v in range(n)]
    for i in range(k):
        a = int(data[3 + 3 * i]) - 1
        b = r + int(data[4 + 3 * i]) - 1
        diff = colour[a] ^ colour[b] ^ int(data[5 + 3 * i])
        x, y = label[a], label[b]
        if x == y:
            if diff:
                print(-1)
                return
            continue
        for v in group[x]:
            label[v] = y
            colour[v] ^= diff
            group[y].append(v)
        group[x] = []
    total = 0
    for g in group:
        one = sum(colour[v] for v in g)
        total += min(one, len(g) - one)
    print(total)


main()
