def z_array(s):
    n = len(s)
    z = [0] * n
    left = right = 0
    for i in range(1, n):
        k = 0
        if i < right:
            k = z[i - left]
            if k > right - i:
                k = right - i
        while i + k < n and s[k] == s[i + k]:
            k += 1
        z[i] = k
        if i + k > right:
            left, right = i, i + k
    return z


def find_headline(p, t):
    # Return (number of windows carrying p, 1-based start of the first; 0 if none).
    # TODO: your code here
    return 0, 0


def main():
    # read the input, solve, print
    pass


main()
