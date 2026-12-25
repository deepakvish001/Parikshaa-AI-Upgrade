import sys


def wire_queries(h, asks):
    # Return a list with (number of wires, sum of lengths) for each question.
    n = len(h)
    size = 1
    while size < n:
        size *= 2
    lefts = [[] for _ in range(2 * size)]
    stack = []
    for j in range(n):
        while stack and h[stack[-1]] <= h[j]:
            lefts[size + j].append(stack.pop())
        if stack:
            lefts[size + j].append(stack[-1])
            if h[stack[-1]] == h[j]:
                stack.pop()
        lefts[size + j].reverse()
        stack.append(j)  # viz: push
    sums = [None] * (2 * size)
    keys = [[] for _ in range(2 * size)]
    for j in range(n):
        keys[size + j] = [(i << 20) | (j - i) for i in lefts[size + j]]
    for node in range(2 * size - 1, 0, -1):
        if node < size:
            keys[node] = sorted(keys[2 * node] + keys[2 * node + 1])
        sums[node] = list(accumulate((key & 1048575 for key in keys[node]), initial=0))
    result = []
    last = 0
    for x, y in asks:
        l, r = (x + last) % n, (y + last) % n
        if l > r:
            l, r = r, l
        low = l << 20
        a, b = l + size, r + size + 1
        nodes = []
        while a < b:
            if a & 1:
                nodes.append(a)
                a += 1
            if b & 1:
                b -= 1
                nodes.append(b)
            a >>= 1
            b >>= 1
        wires = total = 0
        for node in nodes:
            at = bisect_left(keys[node], low)
            wires += len(keys[node]) - at
            total += sums[node][-1] - sums[node][at]
        result.append((wires, total))
        last = total
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    asks = list(zip(rest[0::2], rest[1::2]))
    for wires, total in wire_queries(data[2:2 + n], asks):
        print(wires, total)


from bisect import bisect_left
from itertools import accumulate

main()
