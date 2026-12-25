import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, low, high = data[:3]
    m = data[3:]
    ways = [1] + [0] * n
    for end in range(1, n + 1):
        last = m[end - 1]
        biggest = 0
        least = 10**10
        for start in range(end, max(0, end - high), -1):
            x = m[start - 1]
            if start < end and x <= last:
                break
            if x > biggest and end - start + 1 >= low:
                ways[end] = (ways[end] + ways[start - 1]) % 1000000007
            biggest = max(biggest, x)
    print(ways[n])


main()
