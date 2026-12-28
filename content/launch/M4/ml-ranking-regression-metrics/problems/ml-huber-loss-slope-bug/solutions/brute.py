import sys


def one_limit(guess, truth, delta):
    loss = 0.0
    slope = 0.0
    for p, y in zip(guess, truth):
        r = p - y
        if r > delta:
            loss += delta * r - delta * delta / 2
            slope += delta
        elif r < -delta:
            loss += -delta * r - delta * delta / 2
            slope -= delta
        else:
            loss += r * r / 2
            slope += r
    return loss / len(guess), slope / len(guess)


def main():
    lines = sys.stdin.read().split("\n")
    for i in range(int(lines[0])):
        guess, truth, deltas = ([float(x) for x in row.split()] for row in lines[2 + 4 * i:5 + 4 * i])
        for delta in deltas:
            print("%.6f %.6f" % one_limit(guess, truth, delta))


main()
