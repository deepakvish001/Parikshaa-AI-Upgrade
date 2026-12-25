import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    notes = [int(x) for x in data[1:]]
    top = 1
    for note in notes:
        while top <= note:
            top *= 2
    best_total, best_row = None, None
    for first in range(top):
        row = [first]
        for note in notes:
            row.append(row[-1] ^ note)
        total = sum(row)
        if best_total is None or total < best_total:
            best_total, best_row = total, row
    print(*best_row)


main()
