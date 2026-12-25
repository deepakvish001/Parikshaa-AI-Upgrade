import sys


M = 998244353


def free_circles(to, s):
    # to[i] and the students are numbered from 1; to[0] is unused.
    n = len(to) - 1
    taken = [False] * (n + 1)
    for j in to[1:]:
        taken[j] = True
    done = [False] * (n + 1)
    chains = clean = closed = 0
    for start in range(1, n + 1):
        if taken[start]:
            continue
        at, mark = start, False
        while at:
            done[at] = True  # viz: walk
            mark = mark or s[at - 1] == "1"
            at = to[at]
        chains += 1
        clean += not mark
    for start in range(1, n + 1):
        if done[start]:
            continue
        at, mark = start, False
        while not done[at]:
            done[at] = True  # viz: ring
            mark = mark or s[at - 1] == "1"
            at = to[at]
        closed += not mark
    inv = [0, 1] + [0] * (n - 1)
    for i in range(2, n + 1):
        inv[i] = (M - M // i) * inv[M % i] % M
    return (closed + sum(inv[1:chains + 1]) * clean * (inv[chains] if chains else 0)) % M


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(free_circles([0] + [int(x) for x in data[1:n + 1]], data[n + 1]))


main()
