import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, h = data[:3]
    men = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    level = [i for i in range(n) if men[i][0] == 0]
    used = set(level)
    size = 1
    while level:
        if any(men[i][1] >= L for i in level):
            print(size)
            return
        following = []
        for i in level:
            for j in range(n):
                if j not in used and men[j][0] <= men[i][1] - h:
                    used.add(j)
                    following.append(j)
        level = following
        size += 1
    print(-1)


main()
