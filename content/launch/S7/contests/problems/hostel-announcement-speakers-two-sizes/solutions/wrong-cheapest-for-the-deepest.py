import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [0] + [int(x) for x in data[1:n + 1]]
    q = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = int(data[2 * n + 1 + 2 * i]), int(data[2 * n + 2 + 2 * i])
        near[u].append(v)
        near[v].append(u)
    order, seen = [1], {1}
    for x in order:
        for y in near[x]:
            if y not in seen:
                seen.add(y)
                order.append(y)
    heard = set()
    total = 0
    work = 0
    for x in reversed(order):
        if x in heard:
            continue
        one = [x] + near[x]
        options = [(p[y], 1, y) for y in one]
        for y in one:
            options.append((q[y], 2, y))
            if work < 10**6:
                work += len(near[y])
                options.extend((q[z], 2, z) for z in near[y])
        cost, reach, at = min(options)
        total += cost
        front = [at]
        heard.add(at)
        for _ in range(reach):
            front = [z for y in front for z in near[y]]
            heard.update(front)
    print(total)


main()
