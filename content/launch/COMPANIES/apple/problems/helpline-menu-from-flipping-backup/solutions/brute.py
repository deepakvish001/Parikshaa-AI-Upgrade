import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    saved = data[1:n + 1]
    side = data[n + 1:]
    levels = [[] for _ in range(n)]
    sys.setrecursionlimit(10000)

    def walk(s, t, depth):
        if not s:
            return
        root = s[0]
        k = t.index(root)
        first_size = k if depth % 2 == 0 else len(t) - 1 - k
        one = s[1:1 + first_size]
        two = s[1 + first_size:]
        if depth % 2 == 0:
            left, right = one, two
        else:
            right, left = one, two
        walk(left, t[:k], depth + 1)
        levels[depth].append(root)
        walk(right, t[k + 1:], depth + 1)

    walk(saved, side, 0)
    print(" ".join(x for level in levels for x in level))


main()
