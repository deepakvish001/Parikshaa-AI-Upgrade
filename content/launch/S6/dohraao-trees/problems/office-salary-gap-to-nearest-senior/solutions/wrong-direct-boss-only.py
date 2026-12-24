import sys


def total_gap(n, parent, salary):
    # parent[i] for i = 2..n, salary[i] for i = 1..n
    children = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        children[parent[i]].append(i)
    seen = []  # the different salaries on the path, sorted
    count = {}  # salary -> how many on the path earn it
    total = 0
    stack = [1]
    while stack:
        node = stack.pop()
        if node < 0:
            s = salary[-node]
            count[s] -= 1
            if not count[s]:
                del seen[bisect.bisect_left(seen, s)]
            continue
        s = salary[node]
        at = bisect.bisect_left(seen, s)
        if seen:
            if count.get(s):
                best = 0
            elif at == 0:
                best = seen[0] - s
            elif at == len(seen) or s - seen[at - 1] < seen[at] - s:
                best = s - seen[at - 1]
            else:
                best = seen[at] - s
            total += abs(s - salary[parent[node]])  # viz: gap
        if count.get(s):
            count[s] += 1
        else:
            count[s] = 1
            seen.insert(at, s)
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
