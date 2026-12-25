import sys


def count_habits(log, gaps):
    # log is a string, gaps is a list of g. Return one count for each g.
    n = len(log)
    order = list(range(n))
    rank = [ord(c) for c in log]
    width = 1
    while True:
        keys = [rank[i] * 100000 + (rank[i + width] + 1 if i + width < n else 0) for i in range(n)]
        order.sort(key=keys.__getitem__)
        groups = 0
        for place in range(n):
            if place and keys[order[place]] != keys[order[place - 1]]:
                groups += 1
            rank[order[place]] = groups
        if groups == n - 1:
            break
        width *= 2
    common = [0] * (n + 1)
    same = 0
    for i in range(n):
        if rank[i] == 0:
            same = 0
            continue
        j = order[rank[i] - 1]
        while i + same < n and j + same < n and log[i + same] == log[j + same]:
            same += 1
        common[rank[i]] = same
        if same:
            same -= 1
    ramp = [0] * (n + 1)
    stack = [[0, n, -1]]
    for place in range(1, n + 1):
        here = common[place]
        low = high = order[place - 1]
        while stack[-1][0] > here:
            depth, a, b = stack.pop()
            low, high = min(low, a), max(high, b)
            above = max(here, stack[-1][0])
            spread = high - low
            if spread > above:
                ramp[spread - above] += 1  # viz: group
                if spread > depth:
                    ramp[spread - depth] -= 1
        if stack[-1][0] == here:
            stack[-1][1] = min(stack[-1][1], low)
            stack[-1][2] = max(stack[-1][2], high)
        else:
            stack.append([here, low, high])
    total = [0] * (n + 1)
    bigger = 0
    for g in range(n - 1, -1, -1):
        bigger += ramp[g + 1]
        total[g] = total[g + 1] + bigger
    runs = [0] * (2 * n + 2)
    stack = [[0, n, -1]]
    for place in range(1, n + 1):
        here = common[place]
        low = high = order[place - 1]
        while stack[-1][0] > here:
            depth, a, b = stack.pop()
            low, high = min(low, a), max(high, b)
            if high > low:
                runs[high - low] += depth - max(here, stack[-1][0])
        if stack[-1][0] == here:
            stack[-1][1] = min(stack[-1][1], low)
            stack[-1][2] = max(stack[-1][2], high)
        else:
            stack.append([here, low, high])
    for d in range(2 * n, -1, -1):
        runs[d] += runs[d + 1] if d < 2 * n else 0
    total = [runs[g + 1] for g in range(n + 1)]
    answers = []
    for g in gaps:
        answers.append(total[g])  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    log = data[2]
    gaps = [int(x) for x in data[3:]]
    print("\n".join(map(str, count_habits(log, gaps))))


main()
