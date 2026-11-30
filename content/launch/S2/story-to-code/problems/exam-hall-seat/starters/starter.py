import sys


def hall_of(roll, s):
    # Return the hall (1-based) of this roll number. Every hall has s seats.
    # TODO: your code here
    return 0


def seat_of(roll, s):
    # Return the seat (1-based) of this roll number inside its hall.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    h, s = int(data[0]), int(data[1])
    q = int(data[2])
    rolls = [0] * q
    for i in range(q):
        rolls[i] = int(data[3 + i])
    out = []
    for i in range(q):
        out.append(f"{hall_of(rolls[i], s)} {seat_of(rolls[i], s)}")
    sys.stdout.write("\n".join(out) + "\n")


main()
