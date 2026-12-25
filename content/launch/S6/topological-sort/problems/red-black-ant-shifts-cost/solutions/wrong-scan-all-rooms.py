import sys


def cheapest_shifts(colours, rules, a, b):
    # colours[i] is the colour of room i + 1; rules is a list of (u, v).
    n = len(colours)
    after = [[] for _ in range(n)]
    need = [0] * n
    for u, v in rules:
        after[u - 1].append(v - 1)
        need[v - 1] += 1
    price = (a, b)
    kind = [0 if c == "R" else 1 for c in colours]
    results = []
    for first in (0, 1):
        waiting = need[:]
        used = [False] * n
        colour, done, cost = first, 0, 0
        while done < n:
            stack = [i for i in range(n) if not used[i] and waiting[i] == 0 and kind[i] == colour]
            if stack:
                cost += price[colour]  # viz: shift
            while stack:
                room = stack.pop()
                used[room] = True
                done += 1
                for v in after[room]:
                    waiting[v] -= 1
                    if waiting[v] == 0:
                        if kind[v] == colour:
                            stack.append(v)
            colour = 1 - colour
        results.append(cost)
    return min(results)


def main():
    data = sys.stdin.read().split()
    n, m, a, b = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    colours = data[4]
    rules = [(int(data[5 + 2 * i]), int(data[6 + 2 * i])) for i in range(m)]
    print(cheapest_shifts(colours, rules, a, b))


main()
