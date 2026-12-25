import sys


def trim_cost(s, lim, cost):
    # s: the garland, lim: 26 limits, cost: one cost per flower. Return the smallest total cost.
    total = 0
    rest = []
    for i, ch in enumerate(s):
        if lim[ord(ch) - 97] == 0:
            total += cost[i]  # viz: cut
        else:
            rest.append(i)  # viz: keep
    start = 0
    while start < len(rest):
        end = start
        while end < len(rest) and s[rest[end]] == s[rest[start]] and rest[end] - rest[start] == end - start:
            end += 1
        extra = end - start - lim[ord(s[rest[start]]) - 97]
        if extra > 0:
            block = sorted(cost[rest[k]] for k in range(start, end))
            total += sum(block[:extra])
        start = end  # viz: block
    return total


def main():
    data = sys.stdin.read().split()
    s = data[0]
    lim = [int(x) for x in data[1:27]]
    cost = [int(x) for x in data[27:]]
    print(trim_cost(s, lim, cost))


main()
