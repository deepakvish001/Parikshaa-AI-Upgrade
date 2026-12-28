import sys


def percentile(ordered, q):
    place = (len(ordered) - 1) * q / 100
    left = int(place)
    if left + 1 >= len(ordered):
        return ordered[-1]
    return ordered[left] + (ordered[left + 1] - ordered[left]) * (place - left)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, n, u, b = (int(a) for a in data[at:at + 4])
        m, p = float(data[at + 4]), float(data[at + 5])
        at += 6
        batches = []
        for _ in range(k):
            batches.append([float(a) for a in data[at:at + n]])
            at += n
        unseen = [float(a) for a in data[at:at + u]]
        at += u
        pool = sorted(a for batch in batches for a in batch)
        lo, hi = min(batches[0]), max(batches[0])
        for batch in batches[1:]:
            lo = m * lo + (1 - m) * min(batch)
            hi = m * hi + (1 - m) * max(batch)
        for low, high in [(pool[0], pool[-1]), (lo, hi), (percentile(pool, p), percentile(pool, 100 - p))]:
            low, high = min(low, 0.0), max(high, 0.0)
            scale = (high - low) / (2 ** b - 1) if high > low else 1.0
            cut = 0
            for a in unseen:
                if a < low - 1e-9 or a > high + 1e-9:
                    cut += 1
            print("%.9f %.9f %.9f %.9f" % (low, high, scale, cut / u))


main()
