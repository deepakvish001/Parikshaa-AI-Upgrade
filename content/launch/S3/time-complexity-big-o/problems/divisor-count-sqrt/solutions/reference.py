import sys

out = []


def count_divisors(n):
    # Divisors come in pairs (i, n // i) with i <= sqrt(n), so i only goes up to sqrt(n): 10^6 steps at most.
    count = 0                      # viz: start
    i = 1
    while i * i <= n:
        if n % i == 0:
            if i * i == n:
                count += 1         # viz: square
            else:
                count += 2         # viz: pair
        i += 1
    return count


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    out.append(count_divisors(n))   # viz: answer
    sys.stdout.write(str(out[0]) + "\n")


main()
