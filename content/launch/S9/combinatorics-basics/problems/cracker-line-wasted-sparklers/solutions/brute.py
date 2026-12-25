import sys


def main():
    data = sys.stdin.read().split()
    n, r, s = int(data[0]), int(data[1]), data[2]
    marks = [i for i in range(n) if s[i] == "?"]
    total = 0
    for chosen in itertools.combinations(marks, r):
        bombs = set(chosen)
        seen = 0
        for i in range(n):
            if s[i] == "1" or i in bombs:
                seen += 1
            else:
                total += seen
    print(total % 1000000007)


import itertools

main()
