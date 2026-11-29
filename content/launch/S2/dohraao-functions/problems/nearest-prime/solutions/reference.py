import sys


def is_prime(n):
    # 0, 1 and negative numbers are not prime. 2 is the only even prime.
    # After that only odd i can divide an odd n, and we stop when i * i > n.
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True


def nearest_prime(n):
    # If n is prime, n is the answer. Otherwise grow the distance d = 1, 2, ...
    # and at each d look below first, then above: the first prime we meet is
    # the closest, and on a tie the smaller one wins.
    found = is_prime(n)  # viz: self
    if found:
        return n
    d = 1
    while True:
        below = is_prime(n - d)  # viz: below
        if below:
            return n - d
        above = is_prime(n + d)  # viz: above
        if above:
            return n + d
        d += 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = nearest_prime(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
