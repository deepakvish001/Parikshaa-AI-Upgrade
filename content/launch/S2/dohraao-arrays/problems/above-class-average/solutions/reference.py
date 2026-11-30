import sys


def above_average(names, marks, n):
    # marks > total / n is the same as marks * n > total, with no fraction. The sum needs 64 bits.
    total = 0
    above = []
    for i in range(n):
        total += marks[i]  # viz: add
    for i in range(n):
        if marks[i] * n > total:  # viz: check
            above.append(names[i])
    return above


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    names = []
    marks = []
    pos = 1
    for _ in range(n):
        names.append(data[pos].decode())
        marks.append(int(data[pos + 1]))
        pos += 2
    above = above_average(names, marks, n)
    if above:
        sys.stdout.write(" ".join(above) + "\n")
    else:
        sys.stdout.write("NONE\n")


main()
