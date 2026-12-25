import sys


def main():
    p, q, b, k = [int(x) for x in sys.stdin.read().split()]
    names = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    whole = p // q
    head = names[whole % b]
    while whole >= b:
        whole //= b
        head = names[whole % b] + head
    tail = []
    for i in range(1, k + 1):
        tail.append(names[p * b ** i // q % b])
    print(head + "." + "".join(tail))


main()
