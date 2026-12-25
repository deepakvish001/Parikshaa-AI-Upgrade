import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    near = {}
    for i in range(q):
        r, c, f = data[3 + 3 * i: 6 + 3 * i]
        u, v = r - 1, n + c - 1
        near.setdefault(u, []).append((v, f))
        near.setdefault(v, []).append((u, f))
        side = {}
        total = 0
        good = True
        for start in near:
            if start in side:
                continue
            side[start] = 0
            todo = [start]
            count = [1, 0]
            while todo:
                x = todo.pop()
                for y, d in near[x]:
                    want = side[x] ^ d
                    if y not in side:
                        side[y] = want
                        count[want] += 1
                        todo.append(y)
                    elif side[y] != want:
                        good = False
            total += min(count)
        if good:
            print(total)
        else:
            print(-1)
            near[u].pop()
            near[v].pop()


main()
