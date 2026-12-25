import sys


def original_token(n, k):
    # k[i] is the step of round i+1. Return the token number.
    x = n
    for step in reversed(k):
        x += (x - 1) // (step - 1)  # viz: round
    return x


def main():
    data = sys.stdin.read().split()
    n, r = int(data[0]), int(data[1])
    k = [int(v) for v in data[2:2 + r]]
    print(original_token(n, k))


main()
