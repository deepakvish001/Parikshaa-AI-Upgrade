import sys

MOD = 10**9 + 7


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    ans = [0] * n
    # TODO: ans[i] = the product of every a[j] with j != i, mod MOD
    sys.stdout.write(" ".join(map(str, ans)) + "\n")


main()
