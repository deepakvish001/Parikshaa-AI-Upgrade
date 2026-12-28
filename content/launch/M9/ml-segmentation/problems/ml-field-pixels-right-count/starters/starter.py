import sys
import numpy as np


def map_report(truth, guess, K, ignore):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        h, w, k, ignore = [int(x) for x in data[at:at + 4]]
        at += 4
        truth = data[at:at + h * w].reshape(h, w)
        at += h * w
        guess = data[at:at + h * w].reshape(h, w)
        at += h * w
        accuracy, mean_iou, mean_dice, iou, dice = map_report(truth, guess, k, ignore)
        print("%.6f %.6f %.6f" % (accuracy, mean_iou, mean_dice))
        print(" ".join("%.6f" % x for x in iou))
        print(" ".join("%.6f" % x for x in dice))


main()
