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
    x_low, x_high, y_low, y_high = 1, n, 1, n
    while x_low <= x_high and y_low <= y_high:
        x, y = (x_low + x_high) // 2, (y_low + y_high) // 2
        left, right = ask(x, y)
        if (left, right) == (x, y):
            return x, y
        if left >= x:
            x_low = x + (left > x)
        if left <= x:
            x_high = x - (left < x)
        if right >= y:
            y_low = y + (right > y)
        if right <= y:
            y_high = y - (right < y)
    if n:
        return x, y
    while True:
        y = (y_low + y_high) // 2
        low, high = x_low, x_high
        while True:
            x = (low + high) // 2
            left, right = ask(x, y)  # viz: press
            if left == x:
                break
            if left > x:
                low = x + 1
            else:
                high = x - 1
        if right == y:
            return x, y
        if right > y:
            x_low, y_low = x, y + 1
        else:
            x_high, y_high = x, y - 1


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k = data[:2]
    for i in range(k):
        rules.append(tuple(data[2 + 4 * i:6 + 4 * i]))
    print(*find_resting(n))


main()
