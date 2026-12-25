import sys


rules = []
presses = 0


def ask(x, y):
    # one press of the button from the setting (x, y); returns the two new numbers
    global presses
    if presses == 900:
        print("Too many questions")
        sys.exit(0)
    presses += 1
    left = right = 1
    for a, b, p, q in rules:
        if x >= a and y >= b:
            if p > left:
                left = p
            if q > right:
                right = q
    return left, right


def find_resting(n):
    # Return (x, y), a setting that ask leaves as it is. Call ask at most 900 times.
    # TODO: your code here
    return 0, 0


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k = data[:2]
    for i in range(k):
        rules.append(tuple(data[2 + 4 * i:6 + 4 * i]))
    print(*find_resting(n))


main()
