import sys


def bigger_rotations(s):
    # Return how many different rotations of s are strictly bigger than s.
    n = len(s)
    d = s + s
    total_length = 2 * n
    z = [0] * total_length
    left = right = 0
    for i in range(1, total_length):
        k = 0
        if i < right:
            k = z[i - left]
            if k > right - i:
                k = right - i
        while i + k < total_length and d[k] == d[i + k]:
            k += 1
        z[i] = k
        if i + k > right:
            left, right = i, i + k
    total = 0
    for i in range(1, n):
        turned = s[i:] + s[:i]
        if turned == s:
            break
        if turned > s:
            total += 1
    return total


def main():
    data = sys.stdin.read().split()
    print(bigger_rotations(data[1]))


main()
