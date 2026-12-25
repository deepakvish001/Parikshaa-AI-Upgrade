import sys


def possible_desks(n, s, t, a, b):
    # Aisle i joins desks a[i] and b[i]. Return the possible desks in increasing order.
    near = [[] for _ in range(n + 1)]
    for i in range(len(a)):
        near[a[i]].append(b[i])
        near[b[i]].append(a[i])
    if t > 0 and not near[s]:
        return []
    best = [[-1] * (n + 1), [-1] * (n + 1)]
    best[0][s] = 0
    queue = [(s, 0)]
    for v, odd in queue:
        steps = best[odd][v] + 1
        for u in near[v]:
            if best[1 - odd][u] < 0:
                best[1 - odd][u] = steps
                queue.append((u, 1 - odd))  # viz: reach
    wanted = best[t % 2]  # viz: pick
    return [v for v in range(1, n + 1) if 0 <= wanted[v] <= t]


def main():
    data = sys.stdin.read().split()
    n, m, s, t = (int(x) for x in data[:4])
    a = [int(x) for x in data[4::2]]
    b = [int(x) for x in data[5::2]]
    desks = possible_desks(n, s, t, a, b)
    print(len(desks))
    if desks:
        print(*desks)


main()
