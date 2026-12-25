import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    bal = data[2:n + 2]
    near = [[] for _ in range(n + 1)]
    for i in range(n + 2, len(data), 3):
        a, b, c = data[i:i + 3]
        near[a].append((b, c))
        near[b].append((a, c))
    far = {1: 0}
    queue = [1]
    for x in queue:
        for y, c in near[x]:
            if y not in far:
                far[y] = far[x] + 1
                queue.append(y)
    total = 0
    for x in range(1, n + 1):
        for y, c in near[x]:
            if far[y] > far[x]:
                stack = [(y, x)]
                extra = 0
                while stack:
                    z, before = stack.pop()
                    extra += bal[z - 1]
                    for t, _ in near[z]:
                        if t != before:
                            stack.append((t, z))
                trips = abs(extra) // cap
                if abs(extra) % cap:
                    trips += 1
                total += trips * c
    print(total)


main()
