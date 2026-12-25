import sys


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    notes = [(int(data[3 + 3 * i]), int(data[4 + 3 * i]), data[5 + 3 * i]) for i in range(m)]
    at = 3 + 3 * m
    for i in range(q):
        x, y = int(data[at + 2 * i]), int(data[at + 2 * i + 1])
        group = list(range(n + 1))
        side = [0] * (n + 1)
        answer = "0 S" if x == y else None
        for j, (u, v, t) in enumerate(notes, 1):
            if answer:
                break
            old, new = group[v], group[u]
            if old == new:
                continue
            flip = side[u] ^ side[v] ^ (1 if t == "O" else 0)
            for bag in range(1, n + 1):
                if group[bag] == old:
                    group[bag] = new
                    side[bag] ^= flip
            if group[x] == group[y]:
                answer = f"{j} {'O' if side[x] != side[y] else 'S'}"
        print(answer or -1)


main()
