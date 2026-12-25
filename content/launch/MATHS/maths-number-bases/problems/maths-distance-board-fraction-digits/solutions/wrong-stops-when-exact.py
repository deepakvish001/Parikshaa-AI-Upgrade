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
    for _ in range(k):
        r *= b
        tail.append(DIGITS[r // q])  # viz: digit
        r %= q
        if r == 0:
            break
    return head + "." + "".join(tail)


def main():
    p, q, b, k = [int(x) for x in sys.stdin.read().split()]
    print(board_text(p, q, b, k))


main()
