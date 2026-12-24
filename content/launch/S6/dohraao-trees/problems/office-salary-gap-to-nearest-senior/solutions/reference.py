import sys


def total_gap(n, parent, salary):
    # parent[i] for i = 2..n, salary[i] for i = 1..n
    children = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        children[parent[i]].append(i)
    seen = []
    total = 0
    stack = [1]
    while stack:
        node = stack.pop()
        if node < 0:
            seen.pop(bisect.bisect_left(seen, salary[-node]))
            continue
        at = bisect.bisect_left(seen, salary[node])
        if seen:
            best = min(abs(salary[node] - v) for v in seen[max(0, at - 1):at + 1])
            total += best  # viz: gap
        seen.insert(at, salary[node])
        stack.append(-node)
        stack.extend(children[node])
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    salary = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(total_gap(n, parent, salary))


import bisect

main()
