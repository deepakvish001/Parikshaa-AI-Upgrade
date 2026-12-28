import sys


def keep(places, score, many):
    return sorted(places, key=lambda p: (-score[p], p))[:many]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1

    def take(many):
        nonlocal at
        at += many
        return data[at - many:at]

    for _ in range(data[0]):
        q, n, x, y, show = take(5)
        base, mid_cost, heavy_cost, budget = take(4)
        firsts, seconds, right = take(x), take(y), take(q)
        cheap = [take(n) for _ in range(q)]
        middle = [take(n) for _ in range(q)]
        heavy = [take(n) for _ in range(q)]
        found = []
        for a in firsts:
            for b in seconds:
                time = base + mid_cost * a + heavy_cost * b
                if b < show or b > a or time > budget:
                    continue
                hits = 0
                for i in range(q):
                    left = keep(range(n), cheap[i], a)
                    left = keep(left, middle[i], b)
                    if right[i] in keep(left, heavy[i], show):
                        hits += 1
                found.append((-hits, time, a, b))
        if found:
            hits, time, a, b = min(found)
            print("%d %d %.6f %d" % (a, b, -hits / q, time))
        else:
            print("0 0 0.000000 0")


main()
