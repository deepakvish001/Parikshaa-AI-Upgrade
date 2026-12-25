import sys


def cheapest_quotes(q, kind, x, y):
    # Return the list of answers to the events of type 3.
    xs = sorted({x[i] for i in range(q) if kind[i] == 3})
    place = {h: i for i, h in enumerate(xs)}
    size = len(xs)
    slope = [0] * (4 * size)
    base = [None] * (4 * size)
    add_rate = add_fee = 0
    answers = []
    for i in range(q):
        if kind[i] == 1:
            m, c = y[i] - add_rate, x[i] - add_fee
            node, lo, hi = 1, 0, size - 1
            while True:
                if base[node] is None:
                    slope[node], base[node] = m, c  # viz: pin
                    break
                mid = (lo + hi) // 2
                if m * xs[mid] + c < slope[node] * xs[mid] + base[node]:
                    slope[node], base[node], m, c = m, c, slope[node], base[node]
                if lo == hi:
                    break
                if m * xs[lo] + c < slope[node] * xs[lo] + base[node]:
                    node, hi = 2 * node, mid
                else:
                    node, lo = 2 * node + 1, mid + 1
        elif kind[i] == 2:
            add_rate += x[i]
            add_fee += y[i]  # viz: hike
        else:
            h, at = x[i], place[x[i]]
            node, lo, hi = 1, 0, size - 1
            best = None
            while base[node] is not None:
                value = slope[node] * h + base[node]
                if best is None or value < best:
                    best = value
                if lo == hi:
                    break
                mid = (lo + hi) // 2
                if at <= mid:
                    node, hi = 2 * node, mid
                else:
                    node, lo = 2 * node + 1, mid + 1
            answers.append(-1 if best is None else best + add_rate * h + add_fee)  # viz: ask
    return answers


def main():
    data = iter(sys.stdin.read().split())
    q = int(next(data))
    kind, x, y = [], [], []
    for _ in range(q):
        t = int(next(data))
        kind.append(t)
        x.append(int(next(data)))
        y.append(int(next(data)) if t != 3 else 0)
    print("\n".join(map(str, cheapest_quotes(q, kind, x, y))))


main()
