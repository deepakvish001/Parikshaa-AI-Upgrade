import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, cap, start, up, down = data[:5]
    loads = [data[5 + 3 * i : 8 + 3 * i] for i in range(k)]
    best = [None]

    def cost(x, y):
        return (y - x) * up if y > x else (x - y) * down

    def go(here, held, done, weight, time):
        if len(done) == k:
            if best[0] is None or time < best[0]:
                best[0] = time
            return
        for i, (a, b, w) in enumerate(loads):
            if i in done:
                continue
            if i in held:
                go(b, held - {i}, done | {i}, weight - w, time + cost(here, b))
            elif weight + w <= cap:
                go(a, held | {i}, done, weight + w, time + cost(here, a))

    go(start, frozenset(), frozenset(), 0, 0)
    print(best[0])


main()
