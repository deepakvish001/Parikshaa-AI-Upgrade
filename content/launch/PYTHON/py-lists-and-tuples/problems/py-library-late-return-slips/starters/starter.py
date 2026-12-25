import sys


def late_books(titles, due, returned):
    # TODO: your code here
    return []


def main():
    lines = sys.stdin.read().split("\n")
    titles = lines[1].split()
    returned = [int(x) for x in lines[2].split()]
    due = [int(x) for x in lines[3].split()]
    late = late_books(titles, due, returned)
    print(len(late))
    for number, title, days in late:
        print(number, title, days)


main()
