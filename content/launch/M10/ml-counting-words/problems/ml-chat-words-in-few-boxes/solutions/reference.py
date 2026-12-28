import sys
import numpy as np


def fill_boxes(chats, B):
    place = {}
    rows, boxes, signs = [], [], []
    for d, chat in enumerate(chats):
        for word in chat:
            if word not in place:
                h = 3000000019
                for letter in word.encode("ascii"):
                    h = (15485863 * h + letter) % 4294967296
                place[word] = (h % B, -1 if h >= 2147483648 else 1)
            box, sign = place[word]
            rows.append(d)
            boxes.append(box)
            signs.append(sign)
    table = np.zeros((len(chats), B), dtype=np.int64)
    at = (np.array(rows, dtype=np.int64), np.array(boxes, dtype=np.int64))
    np.add.at(table, at, np.array(signs, dtype=np.int64))
    each = np.bincount(np.array([box for box, _ in place.values()], dtype=np.int64), minlength=B)
    clashes = int((each * (each - 1) // 2).sum())
    return table, clashes


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, B = map(int, rows[at].split())
        at += 1
        chats = [rows[at + i].split()[1:] for i in range(n)]
        at += n
        table, clashes = fill_boxes(chats, B)
        for row in table.tolist():
            print(" ".join(map(str, row)))
        print(int(clashes))


main()
