from bisect import bisect_left

M = (1 << 61) - 1
B = 131542391


def windows(s, w):
    n = len(s)
    h = [0]
    for i in range(n + w):
        h.append((h[-1] * B + ord(s[i % n])) % M)
    top = pow(B, w, M)
    return [(h[i + w] - h[i] * top) % M for i in range(n)]


def first_match(a, b, w):
    # TODO: your code here
    return -1


def main():
    # read the input, solve, print
    pass


main()
