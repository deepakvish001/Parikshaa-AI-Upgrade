import sys


def wheel_turns(n, requests):
    # Return the signed steps for each request.
    at = 0
    turns = []
    for v in requests:
        seat = v % n
        d = (seat - at) % n
        if d >= n - d and d > 0:
            d -= n
        at = seat
        turns.append(d)  # viz: turn
    return turns


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(*wheel_turns(n, data[2:2 + m]))


main()
