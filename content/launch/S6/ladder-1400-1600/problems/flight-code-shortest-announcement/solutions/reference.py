import sys


def letters_spoken(n, codes):
    # Return the total number of letters spoken.
    codes = sorted(codes)
    share = [0] * (n + 1)
    for i in range(1, n):
        a, b = codes[i - 1], codes[i]
        k = 0
        while k < len(a) and k < len(b) and a[k] == b[k]:
            k += 1
        share[i] = k
    total = 0
    for i in range(n):
        total += min(len(codes[i]), max(share[i], share[i + 1]) + 1)  # viz: say
    return total


def main():
    data = sys.stdin.read().split()
    print(letters_spoken(int(data[0]), data[1:]))


main()
