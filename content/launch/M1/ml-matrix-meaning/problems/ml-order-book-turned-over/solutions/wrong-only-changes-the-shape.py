import sys
import numpy as np


def turn_over(book):
    turned = book.reshape(book.shape[1], book.shape[0])
    return turned, np.array_equal(book, turned)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        book = np.array(data[at:at + m * k], dtype=np.int64).reshape(m, k)
        at += m * k
        old = book.copy()
        turned, same = turn_over(book)
        if not np.array_equal(book, old):
            print("the inputs were changed")
        print("same" if same else "different")
        print("\n".join(" ".join(map(str, row)) for row in turned.tolist()))


main()
