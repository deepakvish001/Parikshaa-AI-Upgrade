import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for c in range(t):
        x = int(data[1 + 2 * c])
        k = int(data[2 + 2 * c])
        # coins = q + (x - q*k) / 2 shrinks as q (the number of k-coins) grows, so take
        # the largest q that leaves an even, non-negative rest for the 2-rupee coins.
        q = x // k
        if (x - q * k) % 2 == 1:
            q -= 1  # 1 k-coin fewer flips the parity of the rest when k is odd
        rest = x - q * k                                                       # viz: plan
        if q < 0 or rest % 2 == 1:
            out.append("-1")                                                   # viz: impossible
        else:
            out.append(str(q + rest // 2))                                     # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
