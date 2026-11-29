import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                # viz: read
    ans = 1
    i = 1
    while i <= n:
        ans = ans * i % MOD         # viz: mul
        i += 1
    print(ans)                      # viz: print


main()
