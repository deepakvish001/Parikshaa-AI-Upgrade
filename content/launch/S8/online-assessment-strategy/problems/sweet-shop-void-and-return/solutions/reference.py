import sys


def bill_totals(key, price):
    # key[i] is "S", "V" or "B"; price[i] matters only for "S". Return the total after each key.
    bill, gone = [], []
    total, shown = 0, []
    for k, p in zip(key, price):
        if k == "S":
            bill.append(p)
            gone.clear()
            total += p
        elif k == "V" and bill:
            gone.append(bill.pop())
            total -= gone[-1]
        elif k == "B" and gone:
            bill.append(gone.pop())
            total += bill[-1]
        shown.append(total)  # viz: key
    return shown


def main():
    data = sys.stdin.read().split()
    key, price = [], []
    i = 1
    for _ in range(int(data[0])):
        key.append(data[i])
        if data[i] == "S":
            price.append(int(data[i + 1]))
            i += 2
        else:
            price.append(0)
            i += 1
    print("\n".join(map(str, bill_totals(key, price))))


main()
