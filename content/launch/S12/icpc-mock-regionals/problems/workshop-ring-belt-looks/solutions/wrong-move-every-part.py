import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    belt = [next(data) for _ in range(n)]
    for _ in range(q):
        kind = next(data)
        if kind == 1:
            k = next(data) % n
            if k:
                belt = belt[-k:] + belt[:-k]
        elif kind == 2:
            belt = belt[::-1]
        elif kind == 3:
            x, y = next(data) - 1, next(data) - 1
            belt[x], belt[y] = belt[y], belt[x]
        else:
            print(belt[next(data) - 1])
    print(*belt)


main()
