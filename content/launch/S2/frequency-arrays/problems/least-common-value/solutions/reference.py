import sys

MAXV = 1000


def least_common(a):
    cnt = [0] * (MAXV + 1)
    for x in a:
        cnt[x] += 1
    # Start best_count above any real count. Skip boxes with 0: those stamps nobody has.
    # Walking up with strict < keeps the smaller number on a tie.
    best = 0
    best_count = len(a) + 1
    for v in range(1, MAXV + 1):
        if cnt[v] > 0:
            c = cnt[v]  # viz: look
            if c < best_count:
                best = v
                best_count = c  # viz: better
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(least_common(a)) + "\n")


main()
