import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    price = {c: int(x) for c, x in zip("abcde", data[1:])}
    n = len(s)
    start = "." * n
    seen = {start: 0}
    todo = [(0, start)]
    while todo:
        cost, row = heapq.heappop(todo)
        if row == s:
            print(cost)
            return
        if cost > seen[row]:
            continue
        for c in set(s):
            for a in range(n):
                for b in range(a + 1, n + 1):
                    nxt = row[:a] + c * (b - a) + row[b:]
                    value = cost + price[c]
                    if value < seen.get(nxt, value + 1):
                        seen[nxt] = value
                        heapq.heappush(todo, (value, nxt))


import heapq

main()
