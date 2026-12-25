import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    at = [{"G": [], "S": []} for _ in range(n + 1)]
    lanes = []
    for i in range(m):
        a, b, c = int(data[2 + 3 * i]), int(data[3 + 3 * i]), data[4 + 3 * i]
        lanes.append((a, b, c))
        at[a][c].append(i)
        at[b][c].append(i)
    if any(len(x["G"]) != len(x["S"]) for x in at):
        print(-1)
        return
    used = [False] * m
    here = lanes[0][1]
    used[0] = True
    order = [1]
    last = lanes[0][2]
    while True:
        want = "S" if last == "G" else "G"
        options = at[here][want]
        while options and used[options[-1]]:
            options.pop()
        if not options:
            break
        i = options.pop()
        used[i] = True
        order.append(i + 1)
        here = lanes[i][1] if lanes[i][0] == here else lanes[i][0]
        last = want
    if len(order) == m:
        print(*order)
    else:
        print(-1)


main()
