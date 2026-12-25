import sys


def main():
    data = sys.stdin.read().split()
    a, b, k, q = map(int, data[:4])
    pairs = [(int(data[4 + 2 * i]) - 1, int(data[5 + 2 * i]) - 1) for i in range(k)]
    drops = [int(x) - 1 for x in data[4 + 2 * k:]]
    adj = [[] for _ in range(a)]
    for x, y in pairs:
        adj[x].append(y)
    owner = [-1] * b
    total = 0

    def place(u, seen):
        for y in adj[u]:
            if y not in seen:
                seen.add(y)
                if owner[y] < 0 or place(owner[y], seen):
                    owner[y] = u
                    return True
        return False

    for x in range(a):
        total += place(x, set())
    answers = [total]
    for d in drops:
        x, y = pairs[d]
        adj[x].remove(y)
        if owner[y] == x and y not in adj[x]:
            owner[y] = -1
            total -= 1
            total += place(x, set())
        answers.append(total)
    print(*answers)


sys.setrecursionlimit(10000)
main()
