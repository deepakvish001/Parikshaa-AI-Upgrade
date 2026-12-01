import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Find the first bad place: the first i with a[i] >= a[i + 1] (0-based).
    bad = -1
    for i in range(n - 1):
        ok = a[i] < a[i + 1]   # viz: pair
        if not ok:
            bad = i
            break
    if bad == -1:
        # Already strictly increasing: removing reading 1 keeps it so, and 1 is the smallest.
        sys.stdout.write("YES 1\n")
        return
    # Any removal other than position bad or bad + 1 leaves that bad pair in the line.
    # Try the earlier one first, so the first one that works is the smallest.
    ans = 0
    for j in (bad, bad + 1):
        fine = True
        last = -1   # the last kept value; every reading is at least 1
        for k in range(n):
            if k == j:
                continue
            if a[k] <= last:
                fine = False
                break
            last = a[k]
        pos = j + 1   # viz: try
        if fine:
            ans = pos
            break
    sys.stdout.write(f"YES {ans}\n" if ans else "NO\n")


main()
