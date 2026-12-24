import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s, k = data[0], data[1], data[2]
    faults = set(data[3:3 + k])
    near = [[] for _ in range(n + 1)]
    for i in range(3 + k, len(data), 3):
        a, b, c = data[i:i + 3]
        near[a].append((b, c))
        near[b].append((a, c))
    far = {s: 0}
    queue = [s]
    for x in queue:
        for y, c in near[x]:
            if y not in far:
                far[y] = far[x] + c
                queue.append(y)
    total = 0
    for x in range(1, n + 1):
        for y, c in near[x]:
            if far[y] > far[x]:
                seen = {x, y}
                stack = [y]
                need = False
                while stack and not need:
                    z = stack.pop()
                    need = z in faults
                    for t, _ in near[z]:
                        if t not in seen:
                            seen.add(t)
                            stack.append(t)
                if need:
                    total += 2 * c
    print(total - max(far[f] for f in faults))


main()
