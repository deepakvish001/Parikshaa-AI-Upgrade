import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])                     # viz: read
    result = 1                                            # viz: start
    for i in range(1, b + 1):
        result = result * a % MOD                         # viz: step
    print(result)                                         # viz: print


main()
