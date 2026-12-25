import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, r, a = data[0], data[1], data[2], data[3:]
    answer = -1
    for mask in range(1, 1 << n):
        total = used = 0
        for i in range(n):
            if mask >> i & 1:
                total += a[i]
                used += 1
        if total % m == r and (answer < 0 or used < answer):
            answer = used
    print(answer)


main()
