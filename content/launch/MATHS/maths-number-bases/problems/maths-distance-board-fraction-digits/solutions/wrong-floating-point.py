import sys


DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def board_text(p, q, b, k):
    # p/q in base b, exactly k digits after the point, cut off and not rounded.
    whole = p // q
    head = DIGITS[whole % b]
    while whole >= b:
        whole //= b
        head = DIGITS[whole % b] + head
    r = p % q
    tail = []
    x = r / q
    for _ in range(k):
        x *= b
        tail.append(DIGITS[int(x)])
        x -= int(x)
    return head + "." + "".join(tail)


def main():
    p, q, b, k = [int(x) for x in sys.stdin.read().split()]
    print(board_text(p, q, b, k))


main()
