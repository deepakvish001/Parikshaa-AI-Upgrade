import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])                  # viz: read
    both_even = a % 2 == 0 and b % 2 == 0              # viz: even
    both_odd = a % 2 != 0 and b % 2 != 0               # viz: odd
    if both_even or both_odd:
        ans = "SAME"
    else:
        ans = "DIFFERENT"
    print(ans)                                         # viz: print


main()
