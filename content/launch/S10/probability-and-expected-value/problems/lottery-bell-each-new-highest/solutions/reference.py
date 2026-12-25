import sys


M = 998244353


def bell_rings(a):
    inv = [0, 1] + [0] * (len(a) - 1)
    for i in range(2, len(a) + 1):
        inv[i] = (M - M // i) * inv[M % i] % M
    a = sorted(a, reverse=True)
    answer = start = 0
    for end in range(len(a)):
        if end + 1 == len(a) or a[end + 1] != a[end]:  # viz: look
            answer = (answer + (end + 1 - start) * inv[end + 1]) % M  # viz: add
            start = end + 1
    return answer


def main():
    data = sys.stdin.read().split()
    print(bell_rings([int(x) for x in data[1:]]))


main()
