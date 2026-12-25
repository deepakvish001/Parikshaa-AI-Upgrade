import sys


def separate_copies(s):
    n = len(s)
    z = [0] * n
    z[0] = n
    left = right = 0
    for i in range(1, n):
        m = 0
        if i < right:
            m = min(z[i - left], right - i)
        while i + m < n and s[m] == s[i + m]:
            m += 1
        z[i] = m
        if i + m > right:
            left, right = i, i + m
    ending = [[] for _ in range(n + 1)]
    for i in range(n):
        ending[z[i]].append(i)
    link = list(range(n + 1))

    def alive(i):
        while link[i] != i:
            link[i] = link[link[i]]
            i = link[i]
        return i

    answers = []
    for k in range(1, n + 1):
        for i in ending[k - 1]:
            link[i] = i + 1
        count = 0
        free = 0
        for i in range(n):
            if z[i] >= k and i >= free:
                count += 1
                free = i + k
        answers.append(count)
    return answers


def main():
    s = sys.stdin.read().strip()
    print(*separate_copies(s))


main()
