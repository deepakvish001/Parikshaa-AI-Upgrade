import sys
from bisect import bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # Python has no TreeMap. change adds up the lines of each minute (a dict), then times is
    # the sorted list of minutes and level[i] is the level just after times[i].
    change = {}
    for i in range(n):
        t = int(data[2 + 2 * i])
        change[t] = change.get(t, 0) + int(data[3 + 2 * i])
    times = sorted(change)
    level = []
    cur = 0
    best, best_t = -1, 0
    for t in times:
        cur += change[t]                                                       # viz: step
        level.append(cur)
        if cur > best:
            best, best_t = cur, t                                              # viz: peak
    out.append(f"{best} {best_t}")
    pos = 2 + 2 * n
    for j in range(q):
        x = int(data[pos + j])
        # bisect_right(times, x) - 1 is the last minute <= x, like floorKey(x) in Java.
        i = bisect_right(times, x)
        out.append(str(level[i - 1]) if i > 0 else "0")                       # viz: ask
    sys.stdout.write("\n".join(out) + "\n")


main()
