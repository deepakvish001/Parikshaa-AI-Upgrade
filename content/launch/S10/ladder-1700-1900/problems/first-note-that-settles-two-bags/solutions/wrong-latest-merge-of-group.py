import sys


def first_known(n, notes, asks):
    up = list(range(n + 1))
    when = [10**9] * (n + 1)
    flip = [0] * (n + 1)
    size = [1] * (n + 1)
    latest = {}

    def climb(v):
        side = 0
        while up[v] != v:
            side ^= flip[v]
            v = up[v]
        return v, side

    for j, (u, v, t) in enumerate(notes, 1):
        a, side_u = climb(u)
        b, side_v = climb(v)
        if a != b:
            if size[a] < size[b]:
                a, b = b, a
            up[b], when[b] = a, j  # viz: join
            flip[b] = side_u ^ side_v ^ (t == "O")
            size[a] += size[b]
            latest[a] = j
    answers = []
    for x, y in asks:
        last, side = 0, 0
        while x != y:
            if when[x] > when[y]:
                x, y = y, x
            if up[x] == x:
                break
            last = max(last, when[x])
            side ^= flip[x]
            x = up[x]
        if x == y and last:
            last = latest[climb(x)[0]]
        answers.append(f"{last} {'O' if side else 'S'}" if x == y else "-1")
    return answers


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    notes = [(int(data[3 + 3 * i]), int(data[4 + 3 * i]), data[5 + 3 * i]) for i in range(m)]
    at = 3 + 3 * m
    asks = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(q)]
    print("\n".join(first_known(n, notes, asks)))


main()
