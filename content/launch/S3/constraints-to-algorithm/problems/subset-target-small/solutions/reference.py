import sys

out = []


def can_pay(a, t):
    # sums holds the total of every subset of the invoices seen so far: 2^n values at the end.
    sums = [0]
    for x in a:
        size = len(sums)
        for i in range(size):
            sums.append(sums[i] + x)              # viz: add
    found = t in sums                             # viz: check
    return "YES" if found else "NO"


def main():
    data = sys.stdin.buffer.read().split()
    n, t = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    out.append(can_pay(a, t))                     # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
