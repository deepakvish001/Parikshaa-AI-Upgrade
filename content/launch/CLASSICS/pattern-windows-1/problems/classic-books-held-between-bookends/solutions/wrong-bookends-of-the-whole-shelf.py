import sys


def count_held(s, checks):
    # checks is a list of (l, r), places from 1. Return a list with one answer per check.
    n = len(s)
    books = [0] * (n + 1)
    left = [-1] * n
    last = -1
    for i, mark in enumerate(s):
        if mark == "|":
            last = i
        left[i] = last
        books[i + 1] = books[i] + (mark == "b")  # viz: scan
    right = [n] * n
    nearest = n
    for i in range(n - 1, -1, -1):
        if s[i] == "|":
            nearest = i
        right[i] = nearest
    answers = []
    for l, r in checks:
        first = max(l - 1, right[0])
        end = min(r - 1, left[n - 1])
        answers.append(books[end] - books[first] if first < end else 0)
    return answers


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    checks = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(q)]
    for answer in count_held(data[2], checks):
        print(answer)


main()
