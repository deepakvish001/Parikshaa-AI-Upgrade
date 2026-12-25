import sys


def join(x, y):
    out = [-10**15] * (len(x) + len(y) - 1)
    for i, a in enumerate(x):
        for j, b in enumerate(y):
            if a + b > out[i + j]:
                out[i + j] = a + b
    return out


def top(*rows):
    size = max(map(len, rows))
    return [max(r[i] for r in rows if i < len(r)) for i in range(size)]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[:2]
    gain = [0] + data[2:n + 2]
    no = [-10**15]
    state = [([0], no, no, no) for _ in range(n + 1)]
    for v in range(n, 0, -1):
        e, o, e2, o2 = state[v]
        used = [-10**15] + [x + gain[v] for x in top(o, e2)]
        done = top(e, used)
        if v == 1:
            print(done[2 * k])
            return
        p, t = data[n + 2 * v - 2:n + 2 * v]
        seek = [-10**15] + [x + gain[v] - t for x in e]
        child = [x - t for x in top(o, [-10**15] + [x + gain[v] for x in o2])]
        a, b, c, d = state[p]
        state[v] = None
        state[p] = (
            top(join(a, done), join(b, seek)),
            top(join(b, done), join(a, seek)),
            top(join(c, done), join(d, seek), join(a, child)),
            top(join(d, done), join(c, seek), join(b, child)),
        )


main()
