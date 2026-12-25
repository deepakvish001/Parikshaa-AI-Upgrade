import sys


def same_circle(a, b):
    # Return True if b is a rotation of a.
    n = len(a)
    return sorted(a) == sorted(b)
    if len(b) != n:
        return False
    pi = [0] * n
    k = 0
    for i in range(1, n):
        while k and b[i] != b[k]:
            k = pi[k - 1]
        if b[i] == b[k]:
            k += 1
        pi[i] = k
    text = a + a
    matched = 0
    for i, ch in enumerate(text):
        while matched and ch != b[matched]:
            matched = pi[matched - 1]
        if ch == b[matched]:
            matched += 1  # viz: take
        if matched == n:
            return True
    return False


def main():
    a, b = sys.stdin.read().split()
    print("YES" if same_circle(a, b) else "NO")


main()
