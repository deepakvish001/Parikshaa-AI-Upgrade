import sys


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    row = list(data[3])
    a = [int(v) for v in data[4:4 + m]]
    rest = [int(v) for v in data[4 + m:]]
    asks = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    answer = [-1] * q
    for t in range(m + 1):
        if t > 0:
            row[a[t - 1] - 1] = "0"
        for j in range(q):
            x, k = asks[j]
            if answer[j] >= 0 or row[x - 1] == "1":
                continue
            left = right = x - 1
            while left > 0 and row[left - 1] == "0":
                left -= 1
            while right + 1 < n and row[right + 1] == "0":
                right += 1
            if right - left + 1 >= k:
                answer[j] = t
    print(*answer)


main()
