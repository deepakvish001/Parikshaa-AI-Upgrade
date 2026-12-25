import sys


def shed_queries(m, events):
    # events is a list of (sign, x).
    half = (m + 1) // 2
    mask = (1 << half) - 1
    highs = 1 << (m - half)
    table = [[0] * (1 << half) for _ in range(highs)]
    above = [[h for h in range(highs) if h & p == p] for p in range(highs)]
    below = [[l for l in range(1 << half) if l & p == l] for p in range(1 << half)]
    out = []
    for sign, x in events:
        lo, hi = x & mask, x >> half
        if sign == "?":
            out.append(sum(map(table[hi].__getitem__, below[lo])))
        else:
            delta = 1 if sign == "+" else -1
            for h in above[hi]:
                table[h][lo] += delta  # viz: update
    return out


def main():
    data = sys.stdin.read().split()
    events = list(zip(data[2::2], map(int, data[3::2])))
    print("\n".join(map(str, shed_queries(int(data[1]), events))))


main()
