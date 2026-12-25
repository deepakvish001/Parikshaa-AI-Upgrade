import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, node = data[0], data[1], data[2]
    weight = data[3:3 + n]
    after = data[3 + n:]
    rest = []
    while node:
        rest.append(node)
        node = after[node - 1]
    out = []
    while rest:
        k = 0
        while k < len(rest) and sum(weight[c - 1] for c in rest[:k]) < limit:
            k += 1
        front = rest[:k]
        if sum(weight[c - 1] for c in front) >= limit:
            front.reverse()
        out += front
        rest = rest[k:]
    print(*out)


main()
