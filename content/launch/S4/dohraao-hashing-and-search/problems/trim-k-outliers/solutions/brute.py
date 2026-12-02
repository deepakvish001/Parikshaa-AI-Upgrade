import sys


def main():
    data = sys.stdin.buffer.read().split()
    g, k = int(data[0]), int(data[1])
    groups = sorted((int(data[2 + 2 * t]), int(data[3 + 2 * t])) for t in range(g))
    total = sum(c for _, c in groups)
    m = total - k
    best = None
    # The kept readings are neighbours in sorted order. Try every start group,
    # walk forward until the window holds m readings, and scan it for its max and min.
    for i in range(g):
        got, j = 0, i
        while j < g and got < m:
            got += groups[j][1]
            j += 1
        if got < m:
            continue
        window = [x for x, _ in groups[i:j]]
        spread = max(window) - min(window)
        if best is None or spread < best:
            best = spread
    print(best)


main()
