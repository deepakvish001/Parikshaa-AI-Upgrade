import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    all_and = a[0]  # start from a real user, not from 0
    seen = 0  # features that at least 1 user has
    more = 0  # features that at least 2 users have
    for i in range(n):
        m = a[i]
        all_and &= m
        more |= seen & m  # viz: more
        seen |= m  # viz: seen
    # Exactly 1 user: seen by someone, but not by 2 or more. Bits are numbered from 0 to 29.
    once = seen & ~more  # viz: once
    sys.stdout.write(f"{all_and} {seen} {bin(once).count('1')}\n")


main()
