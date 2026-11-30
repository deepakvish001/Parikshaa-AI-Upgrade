import sys


def main():
    data = sys.stdin.read().split()
    p, q, d = int(data[0]), int(data[1]), int(data[2])   # viz: read
    bill = p * q                                         # viz: bill
    discount = bill * d // 100                           # viz: discount
    pay = bill - discount                                # viz: pay
    print(pay)                                           # viz: print


main()
