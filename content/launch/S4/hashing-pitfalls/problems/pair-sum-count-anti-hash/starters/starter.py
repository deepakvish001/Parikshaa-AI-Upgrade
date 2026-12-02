import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    ans = 0
    # TODO: count the pairs i < j with a[i] + a[j] == k
    sys.stdout.write(f"{ans}\n")


main()
