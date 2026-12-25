import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    lanes = [(int(data[2 + 3 * i]), int(data[3 + 3 * i]), data[4 + 3 * i]) for i in range(m)]
    sides = {c: [[] for _ in range(n + 1)] for c in "RB"}
    for i, (a, b, c) in enumerate(lanes):
        sides[c][a].append((b, i))
        sides[c][b].append((a, i))
    start, x, colour = lanes[0]
    used = bytearray(m)
    used[0] = 1
    order = [1]
    at = {"R": [0] * (n + 1), "B": [0] * (n + 1)}
    while True:
        want = "B" if colour == "R" else "R"
        row, p = sides[want][x], at[want]
        while p[x] < len(row) and used[row[p[x]][1]]:
            p[x] += 1
        if p[x] == len(row):
            break
        y, i = row[p[x]]
        used[i] = 1
        order.append(i + 1)
        x, colour = y, want
    if len(order) == m and x == start and colour != lanes[0][2]:
        print("YES")
        print(*order)
    else:
        print("NO")


main()
