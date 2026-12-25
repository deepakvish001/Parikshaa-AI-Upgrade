import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    c, k, m = data[0], data[1], data[2]
    count = data[3:]
    if sum(1 for a in count if a >= k) < m:
        print(-1)
        return
    worst = 0
    for mask in range(1 << c):
        if bin(mask).count("1") != m - 1:
            continue
        total = 0
        for i in range(c):
            if mask >> i & 1:
                total += count[i]
            else:
                total += min(count[i], k - 1)
        worst = max(worst, total)
    print(worst + 1)


main()
