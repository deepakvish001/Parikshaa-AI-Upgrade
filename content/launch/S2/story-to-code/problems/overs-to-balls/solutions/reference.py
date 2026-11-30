import sys


def total_balls(overs, balls):
    # One over is 6 balls, so the spell o.b is 6 * o + b balls.
    total = 0
    for i in range(len(overs)):
        total += 6 * overs[i] + balls[i]  # viz: add
    return total


def as_overs(total):
    # Back to cricket notation: full overs, a dot, then the balls left over (0..5).
    full = total // 6  # viz: full
    left = total % 6  # viz: left
    return f"{full}.{left}"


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
