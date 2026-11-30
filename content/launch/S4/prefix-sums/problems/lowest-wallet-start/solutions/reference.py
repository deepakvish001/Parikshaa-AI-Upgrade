import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # pre is the running total a[0] + ... + a[i]. Before day 1 it is 0, and that start counts too:
    # the wallet holds S + 0 = S, and S is at least 1.
    pre = 0
    low = 0
    for i in range(n):
        pre += a[i]  # viz: day
        if pre < low:
            low = pre  # viz: low
    # The balance after day i is S + pre. We need S + low >= 1, so S = 1 - low (low <= 0, so S >= 1).
    s = 1 - low
    sys.stdout.write(str(s) + "\n")  # viz: answer


main()
