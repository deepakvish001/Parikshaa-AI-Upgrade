import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, cap = int(data[0]), int(data[1])
    w = sorted(int(x) for x in data[2:2 + n])
    # l is the lightest person still on the ghat, r the heaviest. The heaviest always gets a boat
    # now; the lightest joins if the 2 fit together.
    l, r = 0, n - 1
    boats = 0
    while l <= r:
        if l < r and w[l] + w[r] <= cap:
            boats += 1  # viz: pair
            l += 1
            r -= 1
        else:
            boats += 1  # viz: alone
            r -= 1
    sys.stdout.write(f"{boats}\n")


main()
