import sys

out = []


class Student:
    """One line of the register: a name and the marks."""

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def beats(self, other):
        # Strictly more marks. On a tie the student who came first stays the topper.
        return self.marks > other.marks


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    best = Student(data[1].decode(), int(data[2]))
    best_name, best_marks = best.name, best.marks          # viz: first
    for i in range(1, n):
        name, marks = data[1 + 2 * i].decode(), int(data[2 + 2 * i])
        s = Student(name, marks)                            # viz: read
        if s.beats(best):
            best = s
            best_name, best_marks = best.name, best.marks  # viz: take
    out.append(best_name)                                   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
