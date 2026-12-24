import sys


def read_tree(data, pos):
    # returns the values and child numbers of one tree; -1 means no child
    m = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + m]]
    val, left, right = [a[0]], [-1], [-1]
    at, i = 1, 0
    while i < len(val):
        for side in (left, right):
            if at < m:
                if a[at] != -1:
                    side[i] = len(val)
                    val.append(a[at])
                    left.append(-1)
                    right.append(-1)
                at += 1
        i += 1
    return val, left, right, pos + 1 + m


def longest(start, val, left, right):
    best, stack = 0, [(start, val[start])]
    while stack:
        x, t = stack.pop()
        if t > best:
            best = t
        for y in (left[x], right[x]):
            if y != -1:
                stack.append((y, t + val[y]))
    return best


def main():
    data = sys.stdin.read().split()
    val, left, right, _ = read_tree(data, 0)
    total = 0
    for x in range(len(val)):
        times = [longest(y, val, left, right) for y in (left[x], right[x]) if y != -1]
        if len(times) == 2:
            total += abs(times[0] - times[1])
    print(total)


sys.setrecursionlimit(30000)
main()
