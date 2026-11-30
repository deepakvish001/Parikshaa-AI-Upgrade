import sys


def main():
    data = sys.stdin.buffer.read().split()
    D, n = int(data[0]), int(data[1])
    L = [int(v) for v in data[2::2]]
    R = [int(v) for v in data[3::2]]
    # Layer 1: a difference array of the bookings. d[D + 1] catches a booking that ends on day D.
    d = [0] * (D + 2)
    for k in range(n):
        d[L[k]] += 1
        d[R[k] + 1] -= 1
    # Layer 2: 1 pass over the days. c[day] = bookings that cover the day; booked counts the days
    # with c >= 1; one[day] = days 1..day with c == 1 (only 1 booking holds them).
    c = [0] * (D + 1)
    one = [0] * (D + 1)
    booked = 0
    for day in range(1, D + 1):
        c[day] = c[day - 1] + d[day]
        if c[day] > 0:
            booked += 1
        one[day] = one[day - 1] + (1 if c[day] == 1 else 0)   # viz: day
    # Cancelling booking k frees exactly its days with c == 1. Cancel the one that frees the fewest.
    least = D + 1
    for k in range(n):
        l, r = L[k], R[k]
        lost = one[r] - one[l - 1]
        least = min(least, lost)   # viz: booking
    print(booked - least)


main()
