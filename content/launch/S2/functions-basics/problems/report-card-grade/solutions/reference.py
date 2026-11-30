import sys


def grade_of(marks):
    # Check from the top band down. Each check needs only the lower edge, because
    # a mark that reaches it is already below every band above. >= keeps the edge inside.
    if marks >= 90:
        return "A"
    if marks >= 75:
        return "B"
    if marks >= 60:
        return "C"
    if marks >= 40:
        return "D"
    return "F"


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        marks = int(data[1 + k])  # viz: read
        grade = grade_of(marks)
        out.append(grade)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
