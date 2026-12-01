import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = sorted(int(x) for x in data[1:1 + n])   # sort the codes: the best pair is next to each other
    best = (1 << 30) - 1   # any XOR of 2 codes below 2^30 is at most 2^30 - 1
    for i in range(1, n):
        x = a[i - 1] ^ a[i]
        best = min(best, x)   # viz: pair
    print(best)


main()
