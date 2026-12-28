import sys
import numpy as np


def student_loss(logits, teacher, labels, heat, mix):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, heat, mix = int(data[at]), int(data[at + 1]), float(data[at + 2]), float(data[at + 3])
        at += 4
        labels = np.array(data[at:at + n], dtype=np.int64)
        at += n
        logits = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        teacher = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        hard, soft, total, slopes = student_loss(logits, teacher, labels, heat, mix)
        print("%.8f %.8f %.8f" % (hard, soft, total))
        for row in slopes:
            print(" ".join("%.8f" % v for v in row))


main()
