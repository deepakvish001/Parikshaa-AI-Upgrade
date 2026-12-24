import sys


def fewest_presses(M, s, t, a, b, broken):
    # Return the fewest presses from level s to level t, or -1.
    steps = [-1] * (M + 1)
    bad = set(broken)
    steps[s] = 0
    queue = [s]
    for v in queue:
        if v == t:
            break
        for w in [x for x in (v + a, v - b, v // 2) if 0 <= x <= M]:
            if steps[w] == -1 and w not in bad:
                steps[w] = steps[v] + 1  # viz: reach
                queue.append(w)
    return steps[t]


def main():
    data = sys.stdin.read().split()
    M, s, t, a, b, c = [int(x) for x in data[:6]]
    broken = [int(x) for x in data[6:]]
    print(fewest_presses(M, s, t, a, b, broken))


main()
