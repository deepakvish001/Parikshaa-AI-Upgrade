import sys
import numpy as np


def beats_missed(teacher, student):
    missed = int(np.count_nonzero(teacher != student))
    return missed, missed / max(1, int(np.count_nonzero(teacher)))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        teacher = np.array(data[at:at + n], dtype=np.int64)
        at += n
        student = np.array(data[at:at + n], dtype=np.int64)
        at += n
        kept = teacher.copy(), student.copy()
        missed, share = beats_missed(teacher, student)
        print("%d %.6f" % (missed, share))
        if not (np.array_equal(teacher, kept[0]) and np.array_equal(student, kept[1])):
            print("the inputs were changed")


main()
