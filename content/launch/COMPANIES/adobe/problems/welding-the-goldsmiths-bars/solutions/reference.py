import sys


def fewest_bars(grade):
    # Return the fewest bars that can be left after welding.
    n = len(grade)

    def bits(mask):
        while mask:
            low = mask & -mask
            yield low.bit_length() - 1
            mask ^= low

    # ends[v][l] has bit e set when the bars l..e-1 can become one bar of grade v
    ends = [[0] * (n + 1)]
    reach = [0] * n
    v = 1
    while v <= max(grade) or any(ends[v - 1]) or (v >= 2 and any(ends[v - 2])):
        cur = [0] * (n + 1)
        near = ends[v - 1]
        far = ends[v - 2] if v >= 2 else ends[0]
        for l in range(n - 1, -1, -1):
            got = 1 << (l + 1) if grade[l] == v else 0
            for m in bits(near[l]):
                got |= near[m] | far[m]
            for m in bits(far[l]):
                got |= near[m]
            cur[l] = got
            reach[l] |= got
        ends.append(cur)
        v += 1
    best = [0] * (n + 1)
    for l in range(n - 1, -1, -1):
        best[l] = 1 + min(best[e] for e in bits(reach[l]))  # viz: cut
    return best[0]


def main():
    data = sys.stdin.read().split()
    grade = [int(x) for x in data[1 : 1 + int(data[0])]]
    print(fewest_bars(grade))


main()
