import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    low = 0
    for b in range(29, -1, -1):
        limit = low | (1 << b)
        count = 0
        for i in range(n):
            x = a[i]
            for j in range(i + 1, n):
                if x ^ a[j] >= limit:
                    count += 1
        if count >= k:
            low = limit
    total = 0
    used = 0
    for i in range(n):
        for j in range(i + 1, n):
            v = a[i] ^ a[j]
            if v > low:
                total += v
                used += 1
    print(total + (k - used) * low)


main()
