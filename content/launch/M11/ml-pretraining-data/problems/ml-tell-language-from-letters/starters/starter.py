import sys
import numpy as np


def pairs(lines):
    codes = [np.frombuffer(s.encode(), dtype=np.uint8).astype(np.int64) for s in lines]
    cur = np.concatenate(codes)
    cur = np.where(cur == 32, 26, cur - 97)
    lens = np.array([len(c) for c in codes])
    owner = np.repeat(np.arange(len(lines)), lens)
    prev = np.empty_like(cur)
    prev[1:] = cur[:-1]
    starts = np.concatenate(([0], np.cumsum(lens)[:-1]))
    prev[starts] = 27
    return prev, cur, owner


def label_lines(train_lines, train_labels, test_lines, n_lang):
    pass


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        n_lang, n, m = map(int, data[at].split())
        at += 1
        labels, lines = [], []
        for row in data[at:at + n]:
            lab, text = row.split(" ", 1)
            labels.append(int(lab))
            lines.append(text)
        at += n
        tests = data[at:at + m]
        at += m
        print(" ".join(map(str, label_lines(lines, labels, tests, n_lang))))


main()
