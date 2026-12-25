import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    students = []
    for i in range(n):
        students.append((-int(data[2 * i + 2]), int(data[2 * i + 1])))
    students.sort()
    for negated, roll in students:
        print(roll, -negated)


main()
