import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, g, q = data[0], data[1], data[2]
    c = data[3 : 3 + k]
    at = 3 + k
    groups = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(g)]
    groups.sort(key=lambda x: (bin(x[0]).count("1"), x[0]))
    at += 2 * g
    total = sum(amount for _, amount in groups)
    for _ in range(q):
        m, t = data[at], data[at + 1]
        at += 2
        room = c[:]
        lost = 0
        if g > 60:
            print(0)
            continue
        merged = sorted(groups + [(m, t)], key=lambda x: (bin(x[0]).count("1"), x[0]))
        for mask, amount in merged:
            for j in range(k):
                if mask >> j & 1:
                    used = min(room[j], amount)
                    room[j] -= used
                    amount -= used
            lost += amount
        print(lost)


main()
