import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    xs = [int(t) for t in data[1:1 + q]]
    m = max(xs)
    # cnt[k] = how many divisors k has, sig[k] = their sum. Every d is a divisor of exactly
    # its multiples d, 2d, 3d, ..., so walking them gives every (divisor, number) pair once.
    cnt = [0] * (m + 1)
    sig = [0] * (m + 1)
    for d in range(1, m + 1):
        top = m // d  # viz: walk
        for k in range(d, top * d + 1, d):
            cnt[k] += 1
            sig[k] += d
    out = []
    for x in xs:
        out.append(f"{cnt[x]} {sig[x]}")  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
