import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:4 * n + 1:2]]   # a[i]: cost of student i to centre A
    b = [int(x) for x in data[2:4 * n + 1:2]]   # b[i]: cost of student i to centre B
    total = 0
    # TODO: send exactly n students to each centre with the least total cost
    print(total)


main()
