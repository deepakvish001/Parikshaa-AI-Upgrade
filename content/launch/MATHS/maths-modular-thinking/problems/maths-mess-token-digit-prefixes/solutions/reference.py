import sys


def token_counter(token, k):
    # Return (lucky moments, counter number).
    rest = 0
    lucky = 0
    for ch in token:
        rest = (rest * 10 + int(ch)) % k  # viz: digit
        if rest == 0:
            lucky += 1
    return lucky, rest


def main():
    data = sys.stdin.read().split()
    k, token = int(data[0]), data[1]
    print(*token_counter(token, k))


main()
