import sys


def reach_lists(n, rules):
    after = [[] for _ in range(n + 1)]
    for a, b in rules:
        after[a].append(b)
    result = [[] for _ in range(n + 1)]
    for start in range(1, n + 1):
        seen = {start}
        queue = [start]
        for x in queue:
            for y in after[x]:
                if y not in seen:
                    seen.add(y)
                    queue.append(y)
        result[start] = queue[1:]
    return result


def largest_group(n, rules):
    # rules[i] = (a, b). Return the costumes of a largest group, in increasing order.
    later = reach_lists(n, rules)
    level = [0] * (n + 1)
    for x in sorted(range(1, n + 1), key=lambda v: -len(later[v])):
        for y in later[x]:
            level[y] = max(level[y], level[x] + 1)
    groups = {}
    for v in range(1, n + 1):
        groups.setdefault(level[v], []).append(v)
    return max(groups.values(), key=len)
    match = [0] * (n + 1)
    left_done = [False] * (n + 1)
    right_done = [False] * (n + 1)

    def augment(x, used):
        for y in later[x]:
            if not used[y]:
                used[y] = True
                if match[y] == 0 or augment(match[y], used):
                    match[y] = x
                    return True
        return False

    for x in range(1, n + 1):
        augment(x, [False] * (n + 1))  # viz: grow
    matched = set(match)
    queue = [x for x in range(1, n + 1) if x not in matched]
    for x in queue:
        left_done[x] = True
    for x in queue:
        for y in later[x]:
            if not right_done[y]:
                right_done[y] = True
                z = match[y]
                if z and not left_done[z]:
                    left_done[z] = True
                    queue.append(z)
    return [v for v in range(1, n + 1) if left_done[v] and not right_done[v]]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    rules = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    group = largest_group(n, rules)
    print(len(group))
    print(*group)


main()
