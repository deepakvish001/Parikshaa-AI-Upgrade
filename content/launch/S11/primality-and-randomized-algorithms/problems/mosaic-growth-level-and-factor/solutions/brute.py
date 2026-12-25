import sys


def main():
    data = sys.stdin.read().split()
    for word in data[1:]:
        n = int(word)
        if n == 1:
            print(-1, -1)
            continue
        p = 2
        while p * p <= n and n % p:
            p += 1
        if n % p:
            p = n
        k = 0
        while n % p == 0:
            n //= p
            k += 1
        if n == 1:
            print(p, k)
        else:
            print(-1, -1)


main()
