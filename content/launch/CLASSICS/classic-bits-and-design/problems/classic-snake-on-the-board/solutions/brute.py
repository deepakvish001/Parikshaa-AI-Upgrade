import sys


def main():
    data = sys.stdin.read().split()
    R, C, f, m = [int(x) for x in data[:4]]
    food = [(int(data[4 + 2 * i]), int(data[5 + 2 * i])) for i in range(f)]
    moves = data[4 + 2 * f]
    body = [(0, 0)]
    score = 0
    for d in moves:
        r, c = body[0]
        r += (d == "D") - (d == "U")
        c += (d == "R") - (d == "L")
        eats = score < f and food[score] == (r, c)
        kept = body if eats else body[:-1]
        if r < 0 or r >= R or c < 0 or c >= C or (r, c) in kept:
            print(-1)
            return
        body = [(r, c)] + kept
        if eats:
            score += 1
        print(score)


main()
