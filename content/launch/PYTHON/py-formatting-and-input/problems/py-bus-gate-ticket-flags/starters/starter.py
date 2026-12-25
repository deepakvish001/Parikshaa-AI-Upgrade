import sys

def gate_report(rows):
    # TODO: your code here
    return 0, 0, ""


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    paid, fine, marks = gate_report(rows)
    print(paid)
    print(fine)
    print(marks)


main()
