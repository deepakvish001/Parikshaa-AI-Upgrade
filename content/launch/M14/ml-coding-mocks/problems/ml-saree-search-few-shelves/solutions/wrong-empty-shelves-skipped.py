import sys
import numpy as np


class Shelves:
    def __init__(self, centres):
        self.centres = centres
        self.row = {}
        self.vectors = np.zeros((16, centres.shape[1]), dtype=np.int64)
        self.numbers = np.zeros(16, dtype=np.int64)
        self.shelf = np.full(16, len(centres))

    def add(self, number, vector):
        if number not in self.row:
            if len(self.row) == len(self.numbers):
                self.vectors = np.concatenate((self.vectors, np.zeros_like(self.vectors)))
                self.numbers = np.concatenate((self.numbers, np.zeros_like(self.numbers)))
                self.shelf = np.concatenate((self.shelf, np.full_like(self.shelf, len(self.centres))))
            self.row[number] = len(self.row)
        at = self.row[number]
        self.vectors[at] = vector
        self.numbers[at] = number
        self.shelf[at] = int(np.argmin(self.far(self.centres, vector)))

    def remove(self, number):
        if number in self.row:
            self.shelf[self.row[number]] = len(self.centres)

    @staticmethod
    def far(table, one):
        gap = table - one
        return np.einsum("ij,ij->i", gap, gap)

    def nearest(self, question, k, shelves):
        opened = np.zeros(len(self.centres) + 1, dtype=bool)
        opened[shelves] = True
        at = np.flatnonzero(opened[self.shelf])
        dist, numbers = self.far(self.vectors[at], question), self.numbers[at]
        if k < len(at):
            close = dist <= np.partition(dist, k - 1)[k - 1]
            dist, numbers = dist[close], numbers[close]
        return numbers[np.lexsort((numbers, dist))[:k]].tolist(), len(at)

    def search(self, question, k, probe):
        shelves = np.argsort(self.far(self.centres, question), kind="stable")
        shelves = shelves[np.isin(shelves, self.shelf)][:probe]
        found, looked = self.nearest(question, k, shelves)
        return found, looked + len(self.centres)

    def recall(self, question, k, probe):
        exact, _ = self.nearest(question, k, np.arange(len(self.centres)))
        if not exact:
            return 1.0
        found, _ = self.search(question, k, probe)
        return len(set(exact) & set(found)) / len(exact)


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
