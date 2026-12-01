import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # Greedy from the top bit: keep bit b if at least k packets contain every bit kept so far plus b.
    ans = 0
    for b in range(29, -1, -1):
        cand = ans | (1 << b)
        cnt = 0
        for v in a:
            if v & cand == cand:
                cnt += 1
        if cnt >= k:
            ans = cand   # viz: keep
    print(ans)


main()
