import sys


def meet_dials(groups):
    # groups is a list of lists of dial sizes. Return a list of (marks, total) pairs.
    top = max(max(group) for group in groups)
    phi = list(range(top + 1))
    for p in range(2, top + 1):
        if phi[p] == p:
            for x in range(p, top + 1, p):
                phi[x] -= phi[x] // p
    depth = [0] * (top + 1)
    for x in range(2, top + 1):
        depth[x] = depth[phi[x]] + 1
    out = []
    for group in groups:
        x = group[0]
        total = 0
        for y in group:
            total += depth[y]
            while x != y and y in group[:2]:
                if x > y:
                    x = phi[x]  # viz: left
                else:
                    y = phi[y]  # viz: right
        out.append((x, total - len(group) * depth[x]))  # viz: done
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    groups = []
    for _ in range(int(data[0])):
        k = int(data[at])
        groups.append([int(x) for x in data[at + 1:at + 1 + k]])
        at += 1 + k
    for marks, total in meet_dials(groups):
        print(marks, total)


main()
