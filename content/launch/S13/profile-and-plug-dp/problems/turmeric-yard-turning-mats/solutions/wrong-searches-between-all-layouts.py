import sys
import heapq


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    r, c = data[0], data[1]
    price = [data[2 + i * (c - 1):2 + (i + 1) * (c - 1)] for i in range(r - 1)]
    layouts = []
    yard = [["."] * c for _ in range(r)]

    def cover(cell):
        while cell < r * c and yard[cell // c][cell % c] != ".":
            cell += 1
        if cell == r * c:
            layouts.append("".join("".join(row) for row in yard))
            return
        i, j = divmod(cell, c)
        if j + 1 < c and yard[i][j + 1] == ".":
            yard[i][j], yard[i][j + 1] = "L", "R"
            cover(cell + 1)
            yard[i][j] = yard[i][j + 1] = "."
        if i + 1 < r:
            yard[i][j], yard[i + 1][j] = "U", "D"
            cover(cell + 1)
            yard[i][j] = yard[i + 1][j] = "."

    cover(0)
    number = {s: t for t, s in enumerate(layouts)}
    near = [[] for _ in layouts]
    for t, s in enumerate(layouts):
        for i in range(r - 1):
            for j in range(c - 1):
                a = i * c + j
                block = s[a:a + 2] + s[a + c:a + c + 2]
                other = {"UUDD": "LRLR", "LRLR": "UUDD"}.get(block)
                if other:
                    s2 = s[:a] + other[:2] + s[a + 2:a + c] + other[2:] + s[a + c + 2:]
                    near[t].append((number[s2], price[i][j]))
    total = 0
    for start in range(len(layouts)):
        dist = [None] * len(layouts)
        heap = [(0, start)]
        while heap:
            d, t = heapq.heappop(heap)
            if dist[t] is not None:
                continue
            dist[t] = d
            for u, w in near[t]:
                if dist[u] is None:
                    heapq.heappush(heap, (d + w, u))
        total += sum(dist)
    print(total % 998244353)


main()
