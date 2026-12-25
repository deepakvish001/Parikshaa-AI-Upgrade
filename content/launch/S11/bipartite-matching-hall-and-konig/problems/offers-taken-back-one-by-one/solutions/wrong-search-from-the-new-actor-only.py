import sys


def main():
    data = sys.stdin.read().split()
    a, b, k, q = map(int, data[:4])
    pairs = [(int(data[4 + 2 * i]) - 1, int(data[5 + 2 * i]) - 1) for i in range(k)]
    drops = [int(x) - 1 for x in data[4 + 2 * k:]]
    adj = [[] for _ in range(a)]
    owner = [-1] * b
    busy = [False] * a
    total = 0

    def place(u, seen):
        for y in adj[u]:
            if y not in seen:
                seen.add(y)
                if owner[y] < 0 or place(owner[y], seen):
                    owner[y] = u
                    return True
        return False

    def add(i):
        nonlocal total
        x, y = pairs[i]
        adj[x].append(y)
        if not busy[x] and place(x, set()):
            busy[x] = True
            total += 1

    gone = set(drops)
    for i in range(k):
        if i not in gone:
            add(i)
    answers = [total]
    for d in reversed(drops):
        add(d)
        answers.append(total)
    print(*answers[::-1])


sys.setrecursionlimit(10000)
main()
