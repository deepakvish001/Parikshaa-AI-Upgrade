import sys
import numpy as np


class Shelves:
    def __init__(self, centres):
        pass

    def add(self, number, vector):
        pass

    def remove(self, number):
        pass


    def search(self, question, k, probe):
        return [], 0

    def recall(self, question, k, probe):
        return 0.0


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        c, d, ops = map(int, rows[at].split())
        shop = Shelves(np.array([r.split() for r in rows[at + 1:at + 1 + c]], dtype=np.int64))
        at += 1 + c
        for text in rows[at:at + ops]:
            op, *rest = text.split()
            rest = [int(v) for v in rest]
            if op == "A":
                shop.add(rest[0], np.array(rest[1:], dtype=np.int64))
            elif op == "D":
                shop.remove(rest[0])
            elif op == "S":
                found, looked = shop.search(np.array(rest[2:], dtype=np.int64), rest[0], rest[1])
                print(" ".join(map(str, [looked] + list(found))))
            else:
                print("%.6f" % shop.recall(np.array(rest[2:], dtype=np.int64), rest[0], rest[1]))
        at += ops


main()
