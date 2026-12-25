import sys


def server_next(k, m, a, b):
    # Return "A" or "B": who serves the next point at the score a : b.
    scores = [a, b]
    points = sum(scores)
    if a >= m and b >= m:
        moves = 2 * m // k + points - 2 * m
    else:
        moves = points // k
    return "AB"[moves % 2]  # viz: score


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        k, m, a, b = map(int, data[1 + 4 * i:5 + 4 * i])
        print(server_next(k, m, a, b))


main()
