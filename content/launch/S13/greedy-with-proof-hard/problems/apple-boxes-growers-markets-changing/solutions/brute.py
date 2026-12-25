import sys


def flow(w, growers, markets):
    n, m = len(growers), len(markets)
    end = n + m + 1
    room = [[0] * (n + m + 2) for _ in range(n + m + 2)]
    for i in range(n):
        room[0][1 + i] = growers[i]
        for j in range(m):
            room[1 + i][1 + n + j] = w
    for j in range(m):
        room[1 + n + j][end] = markets[j]
    sent = 0
    while True:
        back = [-1] * (end + 1)
        back[0] = 0
        todo = [0]
        for u in todo:
            for v in range(end + 1):
                if back[v] < 0 and room[u][v] > 0:
                    back[v] = u
                    todo.append(v)
        if back[end] < 0:
            return sent
        v = end
        while v != 0:
            room[back[v]][v] -= 1
            room[v][back[v]] += 1
            v = back[v]
        sent += 1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, q, w = data[:4]
    growers, markets = data[4:4 + n], data[4 + n:4 + n + m]
    print(flow(w, growers, markets))
    for i in range(q):
        t, x = data[4 + n + m + 2 * i:6 + n + m + 2 * i]
        side = growers if t < 3 else markets
        side[x - 1] += 1 if t % 2 == 1 else -1
        print(flow(w, growers, markets))


main()
