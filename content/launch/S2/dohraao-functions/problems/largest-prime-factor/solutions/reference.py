import sys


def largest_prime_factor(n):
    answer = 1
    # Take out every factor 2 first. After that, n is odd.
    while n % 2 == 0:
        answer = 2  # viz: two
        n //= 2
    # Now try only odd i. Stop when i * i is bigger than what is left of n.
    i = 3
    while i * i <= n:
        while n % i == 0:
            answer = i  # viz: factor
            n //= i
        i += 2
    # Whatever is left and bigger than 1 is a prime, and the biggest one.
    if n > 1:
        answer = n  # viz: leftover
    return answer


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        n = int(data[k])
        answer = largest_prime_factor(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
