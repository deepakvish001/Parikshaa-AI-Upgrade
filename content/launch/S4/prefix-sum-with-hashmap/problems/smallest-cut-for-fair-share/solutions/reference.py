import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, p = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    need = sum(a) % p   # the cut must leave this remainder behind
    if need == 0:
        print(0)
        return
    last = {0: 0}   # residue of a prefix -> the LAST prefix length with it
    pre = 0
    best = n   # n stands for "only the whole array works"
    for j in range(1, n + 1):
        pre = (pre + a[j - 1]) % p
        want = (pre - need) % p
        if want in last and j - last[want] < best:
            best = j - last[want]   # viz: better
        last[pre] = j   # viz: day
    print(best if best < n else -1)


main()
