import sys


def main():
    data = sys.stdin.read().split()
    p, q, d = int(data[0]), int(data[1]), int(data[2])   # viz: read
    total = p * q                                        # viz: total
    discount = total * d // 100                          # viz: discount
    pay = total - discount                               # viz: pay
    print(pay)                                           # viz: print


main()
