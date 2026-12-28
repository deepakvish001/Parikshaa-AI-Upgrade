import sys
import numpy as np


def drop_stop_words(words, stop, keep):
    gone = {w.lower() for w in stop} - {w.lower() for w in keep}
    left = [w for w in words if w.lower() not in gone]
    share = len(set(left)) / len(set(words)) if words else 0.0
    return left, share


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        lists = []
        for _ in range(3):
            n = int(data[at])
            lists.append(data[at + 1:at + 1 + n])
            at += 1 + n
        left, share = drop_stop_words(*lists)
        print(" ".join(left) if left else "-")
        print("%.6f" % share)


main()
