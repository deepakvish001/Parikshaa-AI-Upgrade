import sys


def melt_plan(a, b, c, x, y, z):
    # Return the letters in order ("" if nothing to do), or None when impossible.
    have, want = [a, b, c], [x, y, z]
    gap = [have[i] - want[i] for i in range(3)]
    if len({g % 3 for g in gap}) > 1:
        return None
    m = max(gap)
    if m == 0:
        return ""
    if sum(v > 0 for v in have) < 2:
        return None
    times = [(m - g) // 3 for g in gap]
    out = []
    for _ in range(m):
        have = [v - len(out) for v in (a, b, c)]
        for letter in out:
            have["KPC".index(letter)] += 3
        best = 0
        while not (times[best] and have[(best + 1) % 3] and have[(best + 2) % 3]):
            best += 1
        times[best] -= 1
        have = [have[0] - 1, have[1] - 1, have[2] - 1]
        have[best] += 3
        out.append("KPC"[best])  # viz: melt
    return "".join(out)


def main():
    plan = melt_plan(*map(int, sys.stdin.read().split()))
    if plan is None:
        print(-1)
        return
    print(len(plan))
    if plan:
        print(plan)


main()
