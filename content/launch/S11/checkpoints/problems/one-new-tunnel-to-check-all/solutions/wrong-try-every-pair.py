import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    edges = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    count = 0
    for u in range(1, n + 1):
        for v in range(u + 1, n + 1):
            every = edges + [(u, v)]
            near = {}
            for x, y in every:
                near.setdefault(x, []).append(y)
                near.setdefault(y, []).append(x)
            odd = sum(1 for x in near if len(near[x]) % 2)
            seen = {u}
            todo = [u]
            while todo:
                x = todo.pop()
                for y in near[x]:
                    if y not in seen:
                        seen.add(y)
                        todo.append(y)
            if odd <= 2 and len(seen) == len(near):
                count += 1
    print(count)


main()
