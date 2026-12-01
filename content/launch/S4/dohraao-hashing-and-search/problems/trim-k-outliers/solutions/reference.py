import sys


def main():
    data = sys.stdin.buffer.read().split()
    g, k = int(data[0]), int(data[1])
    groups = sorted((int(data[2 + 2 * t]), int(data[3 + 2 * t])) for t in range(g))
    v = [x for x, _ in groups]
    # pre[t] = how many readings the first t groups (in sorted order) hold
    pre = [0] * (g + 1)
    for t in range(g):
        pre[t + 1] = pre[t] + groups[t][1]
    m = pre[g] - k   # how many readings are kept
    best = None
    j = 0   # the window is the groups i..j
    for i in range(g):
        if j < i:
            j = i
        while j < g and pre[j + 1] - pre[i] < m:
            j += 1   # viz: grow
        if j == g:
            break   # fewer than m readings from group i on, and later starts have even fewer
        spread = v[j] - v[i]
        best = spread if best is None else min(best, spread)   # viz: window
    print(best)


main()
