import sys


def grade_of(marks):
    # Return the grade letter for these marks: "A", "B", "C", "D" or "F".
    # TODO: your code here
    return "?"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        marks = int(data[1 + k])
        out.append(grade_of(marks))
    sys.stdout.write("\n".join(out) + "\n")


main()
