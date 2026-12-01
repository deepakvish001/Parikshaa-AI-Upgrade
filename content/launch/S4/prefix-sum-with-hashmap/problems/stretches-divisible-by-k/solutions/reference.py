import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n]; a[0] is not a day
    # cnt[m] = how many earlier prefixes pre[0..i-1] have remainder m; pre[0] = 0 has remainder 0
    cnt = {0: 1}
    pre = 0
    ans = 0
    for i in range(1, n + 1):
        pre += a[i]
        rem = pre % k   # Python's % is never negative when k > 0
        c = cnt.get(rem, 0)
        ans += c   # viz: count
        cnt[rem] = c + 1
    sys.stdout.write(f"{ans}\n")


main()
