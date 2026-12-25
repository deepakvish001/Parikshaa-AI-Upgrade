import sys


def last_minute(a, b):
    # Return the smallest finishing minute modulo 1000000007.
    order = sorted(range(len(a)), key=lambda i: a[i] / b[i] if b[i] else float("inf"))
    now = 0
    for i in order:
        now = (now * (b[i] + 1) + a[i]) % 1000000007  # viz: dress
    return now


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(last_minute(data[1::2], data[2::2]))


main()
