import sys


def price_to_paise(price):
    # Read the price as text: the digits before the dot are rupees, the two after it are paise.
    dot = price.index(".")
    rupees = 0
    for c in price[:dot]:
        rupees = rupees * 10 + (ord(c) - ord("0"))
    paise = (ord(price[dot + 1]) - ord("0")) * 10 + (ord(price[dot + 2]) - ord("0"))
    return rupees * 100 + paise


def as_rupees(total):
    # Paise part always with two digits: 5505 paise is 55.05, not 55.5.
    p = total % 100
    return str(total // 100) + "." + ("0" if p < 10 else "") + str(p)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    total = 0
    for i in range(n):
        qty = int(data[2 + 3 * i])
        price = data[3 + 3 * i]
        price_paise = price_to_paise(price)  # viz: parse
        total += qty * price_paise  # viz: add
    sys.stdout.write(str(total) + "\n" + as_rupees(total) + "\n")


main()
