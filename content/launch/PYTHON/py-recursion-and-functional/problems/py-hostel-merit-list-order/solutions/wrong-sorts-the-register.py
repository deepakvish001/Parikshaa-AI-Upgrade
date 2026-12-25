import sys


def merit_order(students):
    students.sort(key=lambda s: (-s[1], s[2], s[0]))
    ranked = students
    return [s[0] for s in ranked]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    students = [(data[i], int(data[i + 1]), int(data[i + 2])) for i in range(1, 3 * n + 1, 3)]
    print(" ".join(merit_order(students)))
    print(students[0][0])


main()
