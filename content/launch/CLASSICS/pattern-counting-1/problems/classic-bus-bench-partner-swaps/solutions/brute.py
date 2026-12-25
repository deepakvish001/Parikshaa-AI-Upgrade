import sys


def state(pairs):
    return tuple(sorted(tuple(sorted(p)) for p in pairs))


def done(s):
    return all(a % 2 == 1 and b == a + 1 for a, b in s)


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    a = [int(x) for x in data[1:]]
    start = state((a[2 * i], a[2 * i + 1]) for i in range(m))
    seen = {start}
    level = [start]
    steps = 0
    while not any(done(s) for s in level):
        steps += 1
        nxt = []
        for s in level:
            for i in range(m):
                for j in range(i + 1, m):
                    for x in range(2):
                        for y in range(2):
                            p, q = list(s[i]), list(s[j])
                            p[x], q[y] = q[y], p[x]
                            pairs = list(s)
                            pairs[i], pairs[j] = p, q
                            t = state(pairs)
                            if t not in seen:
                                seen.add(t)
                                nxt.append(t)
        level = nxt
    print(steps)


main()
