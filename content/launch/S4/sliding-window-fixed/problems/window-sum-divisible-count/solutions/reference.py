import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, m, r = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    p = [int(x) for x in data[4:4 + n]]
    s = 0       # the total of the days in the window (index i - k + 1 .. i)
    count = 0   # windows whose total leaves remainder r
    for i in range(n):
        s += p[i]              # day i joins
        if i >= k:
            s -= p[i - k]      # day i - k leaves
        if i >= k - 1:         # the first full window ends at index k - 1
            rem = s % m        # Python's % is never negative when m > 0
            hit = 1 if rem == r else 0
            count += hit   # viz: window
    print(count)


main()
