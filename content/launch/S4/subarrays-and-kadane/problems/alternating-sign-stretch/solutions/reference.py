import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[0..n-1]: the number on each card
    NEG = -4 * 10**18                      # "no such block", smaller than any real score, like LLONG_MIN
    # plus  = best score of a block that ends at card i, where card i gets a + sign
    # minus = best score of a block that ends at card i, where card i gets a - sign
    plus = a[0]                            # the only block that ends at card 0 is [card 0], with a +
    minus = NEG                            # a block cannot start with a -, so card 0 never gets a -
    best = a[0]
    for i in range(1, n):
        # card i gets +: it starts a new block, or it follows a card that got a -
        # card i gets -: it must follow a card that got a +
        plus, minus = a[i] + max(minus, 0), plus - a[i]
        best = max(best, plus, minus)   # viz: card
    sys.stdout.write(str(best) + "\n")


main()
