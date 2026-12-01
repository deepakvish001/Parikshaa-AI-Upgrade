import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n]; a[0] is not a day
    # first[m] = the FIRST prefix index d with pre[d] mod k == m; pre[0] = 0 gives {0: 0}
    first = {0: 0}
    pre = 0
    best = 0
    for i in range(1, n + 1):
        pre += a[i]
        rem = pre % k   # Python's % is never negative when k > 0
        j = first.setdefault(rem, i)   # an old remainder keeps its first index; a new one gets i
        best = max(best, i - j)   # viz: day
    sys.stdout.write(f"{best}\n")


main()
