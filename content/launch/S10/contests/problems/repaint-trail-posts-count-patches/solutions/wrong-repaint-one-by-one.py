import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    posts = list(data[2])
    at = 3
    for _ in range(q):
        kind, l, r = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == "1":
            table = dict(zip("RGB", data[at]))
            at += 1
            for i in range(l - 1, r):
                posts[i] = table[posts[i]]
        else:
            patches = 1
            for i in range(l, r):
                if posts[i] != posts[i - 1]:
                    patches += 1
            print(patches)


main()
