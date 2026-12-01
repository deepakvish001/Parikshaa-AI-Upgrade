import sys


def is_prime(n):
    # 0 and 1 are not prime. Otherwise try divisors only while i * i <= n.
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True


def next_prime(n):
    # Start AT n, not after it: if n is prime, n itself is the answer.
    candidate = n
    while True:
        found = is_prime(candidate)  # viz: try
        if found:
            return candidate
        candidate += 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = next_prime(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
