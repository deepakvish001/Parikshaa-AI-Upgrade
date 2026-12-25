import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    total, small, target = sum(a), min(a), max(a)
    if k == n:
        print(0 if small == target else -1)
        return
    a_step, other = n, k
    while other:
        a_step, other = other, a_step % other
    if total % a_step:
        print(-1)
        return
    while (n * target - total) % k or k * (target - small) > n * target - total:
        target += 1
    print((n * target - total) // k)


main()
