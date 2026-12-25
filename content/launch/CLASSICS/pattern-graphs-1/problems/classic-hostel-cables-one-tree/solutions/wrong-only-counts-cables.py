import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    if m == n - 1:
        print("TREE")
    elif m < n - 1:
        print("APART")
    else:
        print("LOOP")


main()
