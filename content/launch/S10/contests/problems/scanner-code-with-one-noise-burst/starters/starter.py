def z_match(p, t):
    s = p + "#" + t
    z = [0] * len(s)
    left = right = 0
    for i in range(1, len(s)):
        k = 0
        if i < right:
            k = z[i - left]
            if k > right - i:
                k = right - i
        if i + k >= right:
            while i + k < len(s) and s[k] == s[i + k]:
                k += 1
            left, right = i, i + k
        z[i] = k
    return z[len(p) + 1:]


def count_noisy(t, p, G):
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
