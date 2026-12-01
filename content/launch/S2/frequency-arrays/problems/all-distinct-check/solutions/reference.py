import sys

MAXV = 1000
cnt = [0] * (MAXV + 1)  # one count array for every round, made once


def all_distinct(a):
    # Count the values of this round. A box that reaches 2 means a repeat.
    # Before returning, set back to 0 only the boxes this round used.
    ok = True
    for i in range(len(a)):
        x = a[i]
        cnt[x] += 1
        times = cnt[x]  # viz: count
        if times == 2:
            ok = False
    for x in a:
        cnt[x] = 0
    return ok  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append("YES" if all_distinct(a) else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
