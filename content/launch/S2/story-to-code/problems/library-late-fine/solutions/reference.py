import sys


def fine_of(d, p):
    # Each late day pays the rate of its own slab: days 1-7 pay 2, days 8-30 pay 5, later days pay 10.
    if d <= 7:
        raw = 2 * d
    elif d <= 30:
        raw = 2 * 7 + 5 * (d - 7)
    else:
        raw = 2 * 7 + 5 * 23 + 10 * (d - 30)
    # The fine is never more than the price of the book.
    fine = raw if raw <= p else p  # viz: cap
    return fine


def late_fines(days, price):
    q = len(days)
    fines = [0] * q
    for i in range(q):
        fines[i] = fine_of(days[i], price[i])
    return fines


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    days = [0] * q
    price = [0] * q
    for i in range(q):
        days[i] = int(data[1 + 2 * i])
        price[i] = int(data[2 + 2 * i])
    fines = late_fines(days, price)
    sys.stdout.write(" ".join(map(str, fines)) + "\n")


main()
