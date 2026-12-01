import sys


def count_upto(a, x):
    # a is sorted. Count the pairs i < j with a[i] + a[j] <= x.
    l, r = 0, len(a) - 1
    cnt = 0
    while l < r:
        if a[l] + a[r] <= x:
            cnt += r - l   # viz: take
            l += 1
        else:
            r -= 1   # viz: drop
    return cnt


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, L, R = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        a = sorted(map(int, data[pos:pos + n]))
        pos += n
        up_r = count_upto(a, R)
        up_l = count_upto(a, L - 1)
        ans = up_r - up_l
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
