import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = data[2:]
    end = n
    while end >= k:
        a[end - k:end] = a[end - k:end][::-1]
        end -= k
    print(" ".join(a))


main()
