import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    at = n + 1 if n > 1 else 2
    reach = [0] + [int(x) for x in data[at:at + n]]
    at += n
    for t in range(q):
        u, v = int(data[at + 2 * t]), int(data[at + 2 * t + 1])
        sends = {u: 0}
        todo = [u]
        for x in todo:
            y = x
            for _ in range(reach[x]):
                if y == v or y == 1:
                    break
                y = parent[y]
                if y not in sends:
                    sends[y] = sends[x] + 1
                    todo.append(y)
        print(sends.get(v, -1))


main()
