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
    pi = [0] * n
    for i in range(1, n):
        j = pi[i - 1]
        while j and s[i] != s[j]:
            j = pi[j - 1]
        pi[i] = j + (s[i] == s[j])
    for i in range(1, n - pi[n - 1]):
        k = z[i]
        if k >= n:  # viz: turn
            break
        if d[i + k] > d[k]:
            total += 1
    return total


def main():
    data = sys.stdin.read().split()
    print(bigger_rotations(data[1]))


main()
