import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    knows = set()
    for i in range(m):
        knows.add((int(data[2 + 2 * i]), int(data[3 + 2 * i])))
    into = [0] * (n + 1)
    out = [0] * (n + 1)
    for a, b in knows:
        out[a] += 1
        into[b] += 1
    for k in range(1, n + 1):
        if out[k] == 0 and into[k] == n - 1:
            print(k)
            return
    print(-1)


main()
