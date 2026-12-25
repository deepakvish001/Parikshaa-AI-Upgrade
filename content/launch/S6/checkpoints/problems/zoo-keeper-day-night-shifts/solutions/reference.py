import sys


def fewest_shifts(n, kinds, rules):
    # kinds is a string; rules is a list of (a, b). Return the number of shifts or -1.
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for a, b in rules:
        after[a].append(b)
        waiting[b] += 1
    shift = [0] + [1 if k == "D" else 2 for k in kinds]
    queue = [x for x in range(1, n + 1) if waiting[x] == 0]
    for x in queue:
        for y in after[x]:
            need = shift[x] + (kinds[x - 1] != kinds[y - 1])
            shift[y] = max(shift[y], need)  # viz: push
            waiting[y] -= 1
            if waiting[y] == 0:
                queue.append(y)
    return max(shift) if len(queue) == n else -1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(fewest_shifts(n, data[2], rules))


main()
