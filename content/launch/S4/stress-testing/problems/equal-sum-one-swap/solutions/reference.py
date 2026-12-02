import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    diff = sum(a) - sum(b)   # Python ints never overflow
    ans = "-1"
    if diff % 2 == 0:
        d = diff // 2   # swapping a[i] and b[j] works exactly when a[i] - b[j] = d
        first = {}   # balance in B -> its first position (1-based)
        for j in range(m):
            if b[j] not in first:
                first[b[j]] = j + 1   # viz: index
        for i in range(n):
            need = a[i] - d   # viz: check
            if need in first:
                ans = "%d %d" % (i + 1, first[need])   # viz: found
                break
    sys.stdout.write(ans + "\n")


main()
