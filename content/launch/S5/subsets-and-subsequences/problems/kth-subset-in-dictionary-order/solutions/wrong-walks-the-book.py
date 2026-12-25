import sys

sys.setrecursionlimit(10000)


def main():
    data = sys.stdin.buffer.read().split()
    for q in range(int(data[0])):
        n, k = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        cur = []

        def walk(lo):
            nonlocal k
            for j in range(lo, n + 1):
                cur.append(j)
                k -= 1
                if k == 0 or walk(j + 1):
                    return True
                cur.pop()
            return False

        walk(1)
        print(*cur)


main()
