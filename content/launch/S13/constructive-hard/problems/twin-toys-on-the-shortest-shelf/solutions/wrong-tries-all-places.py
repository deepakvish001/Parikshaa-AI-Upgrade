import sys


def main():
    sys.setrecursionlimit(10**6)
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    pair_of = {data[i]: i for i in range(1, n + 1)}
    length = 2 * n
    while True:
        shelf = [0] * length

        def go(d):
            if d == 0:
                return True
            for a in range(length - d):
                if shelf[a] == 0 and shelf[a + d] == 0:
                    shelf[a] = shelf[a + d] = pair_of[d]
                    if go(d - 1):
                        return True
                    shelf[a] = shelf[a + d] = 0
            return False

        if go(n):
            break
        length += 1
    print(length)
    print(*shelf)


main()
