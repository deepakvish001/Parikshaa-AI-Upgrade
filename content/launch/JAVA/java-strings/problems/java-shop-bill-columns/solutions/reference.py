import sys


def main():
    data = sys.stdin.read().split()
    rows = {"A": 0, "B": 0}
    sums = {"A": 0, "B": 0}
    for i in range(int(data[0])):
        c, item, qty, paise = data[1 + 4 * i: 5 + 4 * i]
        amount = int(qty) * int(paise)
        rows[c] += 1
        sums[c] += amount
        money = "%d.%02d" % divmod(amount, 100)
        line = str(rows[c]).zfill(3) + "|" + item[:8].ljust(8) + "|" + qty.rjust(4) + "|" + money.rjust(9) + "|"
        print(line.replace(" ", "."))
    for c in "AB":
        money = "%d.%02d" % divmod(sums[c], 100)
        print(("TOTAL" + money.rjust(21) + "|").replace(" ", "."))


main()
