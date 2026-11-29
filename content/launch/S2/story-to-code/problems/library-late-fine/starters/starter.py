import sys


def fine_of(d, p):
    # Return the fine of one return: d days late, a book that costs p.
    # TODO: your code here
    return 0


def late_fines(days, price):
    # Return a new list: box i holds the fine of return i. Tip: call fine_of.
    q = len(days)
    fines = [0] * q
    # TODO: your code here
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
