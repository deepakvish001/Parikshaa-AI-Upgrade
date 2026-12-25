import sys


def letters_left(s):
    n = len(s)
    pi = [0] * n
    for i in range(1, n):
        j = pi[i - 1]
        while j and s[i] != s[j]:
            j = pi[j - 1]
        if s[i] == s[j]:
            j += 1
        pi[i] = j  # viz: fill
    best = n
    border = pi[n - 1]
    while True:
        p = n - border
        copies = max(2, (n + p - 1) // p)
        best = min(best, p * copies - n)
        if not border:
            return best
        border = pi[border - 1]


def main():
    s = sys.stdin.readline().strip()
    print(letters_left(s))


main()
