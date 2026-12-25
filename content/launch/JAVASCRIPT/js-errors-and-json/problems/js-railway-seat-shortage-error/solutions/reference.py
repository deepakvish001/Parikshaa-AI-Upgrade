import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    c, q = data[0], data[1]
    seats = data[2:2 + c]
    out = []
    pos = 2 + c
    for _ in range(q):
        kind, coach, n = data[pos:pos + 3]
        pos += 3
        if coach > c:
            out.append("other RangeError: no coach %d" % coach)
        elif n <= seats[coach - 1]:
            seats[coach - 1] -= n
            out.append("booked %d" % n)
        else:
            short = n - seats[coach - 1]
            if kind == 1:
                out.append("SeatError: coach %d is short by %d | coach %d short %d | true" % (coach, short, coach, short))
            else:
                out.append("waitlist %d" % short)
    print("\n".join(out))


main()
