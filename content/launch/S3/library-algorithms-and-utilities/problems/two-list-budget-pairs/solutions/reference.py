import sys
from bisect import bisect_right

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    A = [int(x) for x in data[3:3 + n]]
    # Sort the caterers once. For a venue cost a, the good caterers are those with b <= t - a,
    # and in sorted B they are exactly the first bisect_right(B, t - a) values (upper_bound).
    B = sorted(int(x) for x in data[3 + n:3 + n + m])                         # viz: sorted
    # Sorting A is not needed for the answer; it only makes the searches faster, as in C++.
    A.sort()
    budgets = [int(x) for x in data[3 + n + m:3 + n + m + q]]
    for t in budgets:
        total = 0
        for a in A:
            k = bisect_right(B, t - a)
            total += k                                                         # viz: search
        out.append(str(total))                                                 # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
