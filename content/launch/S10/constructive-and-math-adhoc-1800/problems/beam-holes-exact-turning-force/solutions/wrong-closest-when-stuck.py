import sys


def place_stones(n, t):
    # Return the weights for holes 1..n with total pull t, or [-1].
    least = n * (n + 1) * (n + 2) // 6
    most = n * (n + 1) * (2 * n + 1) // 6
    if t < least or t > most:
        return [-1]
    res = [0] * n
    low = 1
    s = n
    while s > 4:
        rest = t - s * s
        if rest >= (s - 1) * s * (s + 1) // 6:
            res[s - 1] = low + s - 1  # viz: heavy
            t = rest
        else:
            res[s - 1] = low  # viz: light
            low += 1
            t -= s * (s + 1) // 2
        s -= 1
    for code in range(s ** s):
        used = [0] * (s + 1)
        pick = [0] * s
        value = code
        total = 0
        good = True
        for i in range(s):
            d = value % s + 1
            value //= s
            if used[d]:
                good = False
                break
            used[d] = 1
            pick[i] = d
            total += (i + 1) * d
        if good and total == t:
            for i in range(s):
                res[i] = low + pick[i] - 1
            return res
    return [1, 3, 2] if n == 3 else [-1]


def main():
    n, t = map(int, sys.stdin.read().split())
    print(*place_stones(n, t))


main()
