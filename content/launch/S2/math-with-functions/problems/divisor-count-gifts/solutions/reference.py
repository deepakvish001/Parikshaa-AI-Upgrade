import sys


def count_divisors(n):
    # Divisors come in pairs (i, n // i). Walk i while i * i <= n.
    count = 0
    i = 1
    while i * i <= n:
        if n % i == 0:
            partner = n // i
            if i == partner:
                count += 1  # viz: root
            else:
                count += 2  # viz: pair
        i += 1
    return count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = count_divisors(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
