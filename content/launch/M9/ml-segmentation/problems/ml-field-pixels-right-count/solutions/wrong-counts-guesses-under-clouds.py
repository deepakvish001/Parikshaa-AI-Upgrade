import sys
import numpy as np


def map_report(truth, guess, K, ignore):
    keep = truth != ignore
    t, g = truth[keep], guess[keep]
    in_truth = np.bincount(t, minlength=K)
    in_guess = np.bincount(guess.ravel(), minlength=K)
    both = np.bincount(t[t == g], minlength=K)
    sizes = in_truth + in_guess
    union = sizes - both
    present = union > 0
    iou = np.full(K, -1.0)
    dice = np.full(K, -1.0)
    iou[present] = both[present] / union[present]
    dice[present] = 2 * both[present] / sizes[present]
    if t.size == 0:
        return 0.0, 0.0, 0.0, iou, dice
    return both.sum() / t.size, iou[present].mean(), dice[present].mean(), iou, dice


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
