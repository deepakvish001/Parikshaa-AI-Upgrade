import sys


def rarest_in_range(a, lo, hi):
    # Only codes from lo to hi matter, so boxes 0 .. hi are enough: hi + 1 boxes.
    cnt = [0] * (hi + 1)
    for x in a:
        if x <= hi:
            cnt[x] += 1  # viz: count
    # Walk the shelf from lo to hi. Skip empty boxes: a code with count 0 was never issued.
    best = -1
    for v in range(lo, hi + 1):
        if cnt[v] > 0 and (best == -1 or cnt[v] < cnt[best]):
            best = v  # viz: better
    # Strict < keeps the smaller code on a tie, because the walk goes up.
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, lo, hi = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    sys.stdout.write(str(rarest_in_range(a, lo, hi)) + "\n")


main()
