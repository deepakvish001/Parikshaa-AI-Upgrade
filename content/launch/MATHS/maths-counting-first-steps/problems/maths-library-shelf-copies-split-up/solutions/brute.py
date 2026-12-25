import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    c = [int(x) for x in data[1:]]
    books = []
    for title, copies in enumerate(c):
        books += [title] * copies
    rows = set(permutations(books))
    answer = []
    for title, copies in enumerate(c):
        split = 0
        for row in rows:
            places = [i for i in range(len(row)) if row[i] == title]
            if places[-1] - places[0] + 1 != copies:
                split += 1
        answer.append(split % 1000000007)
    print(*answer)


main()
