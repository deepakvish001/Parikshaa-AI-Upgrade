import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    pay = [0] + data[3:3 + n]
    at = 3 + n
    roads = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
    at += 2 * m
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        near = {}
        for a, b in roads[l - 1:r]:
            near.setdefault(a, []).append(b)
            near.setdefault(b, []).append(a)
        colour = {}
        cost = 0
        fine = True
        for start in sorted(near):
            if start in colour:
                continue
            colour[start] = 0
            side = [0, 0]
            todo = [start]
            while todo:
                x = todo.pop()
                side[colour[x]] += pay[x]
                for y in near[x]:
                    if y not in colour:
                        colour[y] = 1 - colour[x]
                        todo.append(y)
                    elif colour[y] == colour[x]:
                        fine = False
            cost += min(side)
        print(cost if fine else -1)


main()
