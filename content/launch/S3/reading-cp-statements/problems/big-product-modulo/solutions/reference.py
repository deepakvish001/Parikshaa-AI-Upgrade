import sys

M = 10**9 + 7
out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        # Reset for every test: product, plain sum and pair sum of the values seen so far.
        p = 1
        pre = 0
        q = 0
        for k in range(n):
            x = int(data[pos + k])
            r = x % M  # Python's % is never negative here: r is in [0, M)
            q = (q + r * pre) % M  # x pairs with every earlier value: adds x * (their sum)
            pre = (pre + r) % M
            p = p * r % M                                                      # viz: take
        pos += n
        out.append(f"{p} {q}")                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
