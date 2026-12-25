import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    fines = [next(data) for _ in range(n)]
    for _ in range(q):
        l, r, target = next(data), next(data), next(data)
        part = sorted(fines[l - 1:r])
        answer, paid = -1, 0
        for i, f in enumerate(part):
            rest = len(part) - i
            if paid + f * rest >= target:
                answer = (target - paid + rest - 1) // rest
                break
            paid += f
        print(answer)


main()
