import sys


def longest_feast(a, b):
    m = len(b)
    sweet = [0] * (m + 1)
    salty = [0] * (m + 1)
    for c in a:
        ns, nt = sweet[:], salty[:]
        for j in range(1, m + 1):
            if ns[j - 1] > ns[j]:
                ns[j] = ns[j - 1]
            if nt[j - 1] > nt[j]:
                nt[j] = nt[j - 1]
            if b[j - 1] == c:
                if c.isupper():
                    ns[j] = max(ns[j], salty[j - 1] + 1)
                else:
                    nt[j] = max(nt[j], sweet[j - 1] + 1)
        sweet, salty = ns, nt  # viz: dish
    return max(sweet[m], salty[m])


def main():
    a, b = sys.stdin.read().split()
    print(longest_feast(a, b))


main()
