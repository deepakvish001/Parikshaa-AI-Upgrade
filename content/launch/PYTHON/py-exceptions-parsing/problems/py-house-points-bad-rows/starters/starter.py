import sys


def add_points(rows):
    # TODO: your code here
    return {}, []


def main():
    data = sys.stdin.read().split("\n")
    totals, bad = add_points(data[1:int(data[0]) + 1])
    for house, total in totals.items():
        print(house, total)
    print("bad", " ".join(map(str, bad)) if bad else "none")


main()
