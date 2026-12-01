import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # a[0..n-1], the pass ids in log order
    ans = 0
    # TODO: count the blocks with exactly k different ids
    print(ans)


main()
