import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a, b, k = data[:3]
    adj = [0] * a
    for i in range(k):
        adj[data[3 + 2 * i] - 1] |= 1 << (data[4 + 2 * i] - 1)
    owner = {}

    def place(x, seen):
        for y in range(b):
            if adj[x] >> y & 1 and y not in seen:
                seen.add(y)
                if y not in owner or place(owner[y], seen):
                    owner[y] = x
                    return True
        return False

    if not all(place(x, set()) for x in range(a)):
        print(-1)
        return
    whole = 0
    for row in adj:
        whole |= row
    best = bin(whole).count("1") - a
    for x in range(a):
        best = min(best, bin(adj[x]).count("1") - 1)
        for z in range(x):
            best = min(best, bin(adj[x] | adj[z]).count("1") - 2)
    print(best)


sys.setrecursionlimit(10000)
main()
