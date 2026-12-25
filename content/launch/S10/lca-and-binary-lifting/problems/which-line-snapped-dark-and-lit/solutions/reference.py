import sys


def suspect_lines(n, parent, reports):
    # reports is a list of (dark, lit). Return one count per report.
    levels = n.bit_length()
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    up = [[1, 1] + parent[2:]]
    for k in range(1, levels):
        prev = up[-1]
        up.append([prev[p] for p in prev])

    def meet(a, b):
        if depth[a] < depth[b]:
            a, b = b, a
        d = depth[a] - depth[b]
        for k in range(levels):
            if d >> k & 1:
                a = up[k][a]
        if a == b:
            return a
        for k in range(levels - 1, -1, -1):
            if up[k][a] != up[k][b]:
                a, b = up[k][a], up[k][b]
        return up[0][a]

    answers = []
    for dark, lit in reports:
        top = dark[0]
        for pole in dark:
            top = meet(top, pole)  # viz: dark
        safe = 0
        for pole in lit:
            safe = max(safe, depth[meet(top, pole)])  # viz: lit
        answers.append(depth[top] - safe)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    at = n + 1
    reports = []
    for _ in range(q):
        k, m = data[at], data[at + 1]
        at += 2
        reports.append((data[at:at + k], data[at + k:at + k + m]))
        at += k + m
    print("\n".join(map(str, suspect_lines(n, parent, reports))))


main()
