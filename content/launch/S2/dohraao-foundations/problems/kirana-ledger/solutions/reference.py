import sys


def main():
    data = sys.stdin.buffer.read().decode().split()
    n = int(data[0])
    balance = 0  # Python ints never overflow; C++ and Java need 64 bits here
    best_spend, best_item = 0, "NONE"
    for k in range(n):
        sign, amount, item = data[1 + 3 * k], int(data[2 + 3 * k]), data[3 + 3 * k]
        balance += amount if sign == "+" else -amount  # viz: money
        if sign == "-" and amount > best_spend:  # strict >, so the first biggest spend stays
            best_spend = amount
            best_item = item  # viz: spend
    sys.stdout.write(str(balance) + "\n" + best_item + "\n")


main()
