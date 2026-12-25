def factors(n):
    found = []
    d = 2
    while d * d <= n:
        if n % d == 0:
            e = 0
            while n % d == 0:
                n //= d
                e += 1
            found.append((d, e))
        d += 1 if d == 2 else 2
    if n > 1:
        found.append((n, 1))
    return found


def notice_cycle(a, m):
    # Return [s, p] for the board that starts at 1 % m and is multiplied by a.
    # TODO: your code here
    return [0, 0]


def main():
    # read the input, solve, print
    pass


main()
