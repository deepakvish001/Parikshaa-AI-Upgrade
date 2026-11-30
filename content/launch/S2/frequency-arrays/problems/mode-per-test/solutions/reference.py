import sys

MAXV = 100000
cnt = [0] * (MAXV + 1)  # one box per sweet code, made once for all the days


def mode_of(a):
    for x in a:
        cnt[x] += 1
    # Walk this day's codes, not all 100001 boxes. Strict > keeps the smaller code on a tie.
    best = a[0]
    best_count = cnt[a[0]]
    for i in range(len(a)):
        x = a[i]
        if cnt[x] > best_count or (cnt[x] == best_count and x < best):
            best = x
            best_count = cnt[x]  # viz: better
    # Clear only the boxes this day used, so the next day starts from zeros.
    for x in a:
        cnt[x] = 0  # viz: reset
    return best


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(str(mode_of(a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
