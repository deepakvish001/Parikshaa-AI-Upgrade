import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    at = n + 1 if n > 1 else 2
    rating = [0] + [int(x) for x in data[at:at + n]]
    at += n
    for t in range(q):
        u, w = int(data[at + 2 * t]), int(data[at + 2 * t + 1])
        while u:
            if w >= rating[u]:
                w %= rating[u]
            u = parent[u]
        print(w)


main()
