import sys


def main():
    data = sys.stdin.read().split()
    size = int(data[1])
    words = sorted(data[2:])
    found = []
    for rows in itertools.product(words, repeat=size):
        if all(rows[i][j] == rows[j][i] for i in range(size) for j in range(size)):
            found.append(rows)
    print(len(found))
    for rows in found:
        print(" ".join(rows))


import itertools
main()
