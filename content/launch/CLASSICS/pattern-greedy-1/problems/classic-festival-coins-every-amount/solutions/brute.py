import sys


def add(bits, value, full):
    return (bits | (bits << value)) & full


def search(bits, left, start, amount, full):
    if bits == full:
        return True
    if left == 0:
        return False
    for value in range(start, amount + 1):
        if search(add(bits, value, full), left - 1, value, amount, full):
            return True
    return False


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, amount = data[0], data[1]
    full = (1 << (amount + 1)) - 1
    bits = 1
    for coin in data[2:]:
        if coin <= amount:
            bits = add(bits, coin, full)
    k = 0
    while not search(bits, k, 1, amount, full):
        k += 1
    print(k)


main()
