import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, t = int(data[0]), int(data[1]), int(data[2])
    a = [0] + [int(x) for x in data[3:3 + n]]   # a[1..n]; a[0] is not a reading
    w = t + 1          # bucket width: 2 readings in 1 bucket differ by at most t
    last = {}          # bucket id -> the latest index whose reading fell into it
    ans = "-1"
    for j in range(1, n + 1):
        b = a[j] // w  # Python's // rounds down, also for negative readings
        best = 0
        for nb in (b - 1, b, b + 1):
            i = last.get(nb, 0)
            if i > 0 and j - i <= k and abs(a[i] - a[j]) <= t and i > best:
                best = i
        if best > 0:
            ans = str(best) + " " + str(j)   # viz: found
            break
        last[b] = j   # viz: keep
    sys.stdout.write(ans + "\n")


main()
