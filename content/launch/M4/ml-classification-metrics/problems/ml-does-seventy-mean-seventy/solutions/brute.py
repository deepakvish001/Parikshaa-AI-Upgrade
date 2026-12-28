import sys


def promise_gaps(chance, sick, bins):
    expected, worst, too_much = 0.0, 0.0, 0
    for k in range(bins):
        inside = []
        for c, s in zip(chance, sick):
            low = c * bins >= k * 10000
            high = c * bins < (k + 1) * 10000 or (k == bins - 1 and c == 10000)
            if low and high:
                inside.append((c, s))
        if not inside:
            continue
        said = sum(c for c, _ in inside)
        real = 10000 * sum(s for _, s in inside)
        gap = abs(said - real) / 10000 / len(inside)
        expected += gap * len(inside) / len(chance)
        worst = max(worst, gap)
        if said > real:
            too_much += 1
    return expected, worst, too_much


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, bins = data[at], data[at + 1]
        at += 2
        chance = data[at:at + n]
        at += n
        sick = data[at:at + n]
        at += n
        e, w, c = promise_gaps(chance, sick, bins)
        print("%.6f %.6f %d" % (e, w, c))


main()
