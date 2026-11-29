import sys


def trailing_zeros(n):
    # Every zero at the end is one 10 = 2 * 5, and there are more 2s than 5s.
    # So count the 5s: n // 5 + n // 25 + n // 125 + ...
    # Dividing m by 5 each time gives exactly those terms and never overflows.
    count = 0
    m = n
    while m >= 5:
        m //= 5
        count += m  # viz: add
    return count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        answer = trailing_zeros(n)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
