import sys


def late_books(titles, due, returned):
    result = []
    for number, (title, last, back) in enumerate(zip(titles, due, returned), 1):
        if back > last:
            result.append((titles.index(title) + 1, title, back - last))
    return result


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
