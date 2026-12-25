import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    words = data[2:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            x, y = words[i], words[j]
            where = [k for k in range(m) if x[k] != y[k]]
            if len(where) == 1:
                total += 1
            elif len(where) == 2:
                u, v = where
                if v == u + 1 and x[u] == y[v] and x[v] == y[u]:
                    total += 1
    print(total)


main()
