import sys


def total_balls(overs, balls):
    # Return the total number of balls in all spells. Spell i is overs[i] overs and balls[i] balls.
    # TODO: your code here
    return 0


def as_overs(total):
    # Return total balls in cricket notation, for example 62 balls -> "10.2".
    # TODO: your code here
    return "0.0"


def main():
    data = sys.stdin.buffer.read().split()
    k = int(data[0])
    overs = [0] * k
    balls = [0] * k
    for i in range(k):
        overs[i] = int(data[1 + 2 * i])
        balls[i] = int(data[2 + 2 * i])
    sys.stdout.write(as_overs(total_balls(overs, balls)) + "\n")


main()
