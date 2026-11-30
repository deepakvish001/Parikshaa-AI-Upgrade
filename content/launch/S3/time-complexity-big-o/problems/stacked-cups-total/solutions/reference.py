import sys

out = []


def total_cups(n):
    # Total = n(n+1)(n+2) / 6. Divide one factor by 3 and one by 2 first, so the product stays small.
    f = [n, n + 1, n + 2]             # viz: start
    for j in range(3):
        if f[j] % 3 == 0:
            f[j] //= 3                # viz: three
            break
    for j in range(3):
        if f[j] % 2 == 0:
            f[j] //= 2                # viz: two
            break
    total = f[0] * f[1] * f[2]        # viz: product
    return total


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    out.append(total_cups(n))         # viz: answer
    sys.stdout.write(str(out[0]) + "\n")


main()
