import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    change = [next(data) for _ in range(n)]
    for _ in range(q):
        t, a, b = next(data), next(data), next(data)
        if t == 1:
            change[a - 1] = b
            continue
        count, answer = 0, -1
        for i in range(a - 1, n):
            count += change[i]
            if count >= b:
                answer = i + 1
                break
        print(answer)


main()
