import sys
import numpy as np


def script_bill(letters, tokens, extra, sends, price):
    k, m = letters.shape
    own = tokens.sum(axis=1)
    per_letter = (tokens / np.maximum(letters, 1)).mean(axis=1)
    paid = own + m * extra
    bill = sends * price * paid / 1000000
    return np.stack([per_letter, bill, bill / bill[0]], axis=1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m, extra, sends = (int(x) for x in data[at:at + 4])
        price = float(data[at + 4])
        at += 5
        letters = np.array(data[at:at + k * m], dtype=np.int64).reshape(k, m)
        at += k * m
        tokens = np.array(data[at:at + k * m], dtype=np.int64).reshape(k, m)
        at += k * m
        for row in script_bill(letters, tokens, extra, sends, price):
            print("%.6f %.6f %.6f" % (row[0], row[1], row[2]))


main()
