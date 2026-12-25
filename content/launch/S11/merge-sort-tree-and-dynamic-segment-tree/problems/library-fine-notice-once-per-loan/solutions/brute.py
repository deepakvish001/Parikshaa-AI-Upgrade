import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    left = [int(next(data)) for _ in range(n)]
    late = [False] * n
    for _ in range(q):
        if next(data) == "1":
            l, r, d = int(next(data)), int(next(data)), int(next(data))
            sent = 0
            for i in range(l - 1, r):
                if not late[i]:
                    left[i] -= d
                    if left[i] <= 0:
                        late[i] = True
                        sent += 1
            print(sent)
        else:
            i, d = int(next(data)), int(next(data))
            left[i - 1] = d
            late[i - 1] = False


main()
