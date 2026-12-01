import sys


def hall_of(roll, s):
    # roll - 1 students sit before this one; every full hall holds s of them.
    hall = (roll - 1) // s + 1  # viz: hall
    return hall


def seat_of(roll, s):
    # Inside the hall, (roll - 1) % s students sit before this one.
    seat = (roll - 1) % s + 1  # viz: seat
    return seat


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
