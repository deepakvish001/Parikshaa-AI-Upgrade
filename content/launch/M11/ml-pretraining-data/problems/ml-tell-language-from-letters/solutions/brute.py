import sys
import math

ALPHA = "abcdefghijklmnopqrstuvwxyz "


def label_lines(train_lines, train_labels, test_lines, n_lang):
    cnt = [[[0] * 27 for _ in range(28)] for _ in range(n_lang)]
    lines_of = [0] * n_lang
    for text, lab in zip(train_lines, train_labels):
        lines_of[lab] += 1
        prev = 27
        for ch in text:
            cur = ALPHA.index(ch)
            cnt[lab][prev][cur] += 1
            prev = cur
    total = len(train_lines)
    out = []
    for text in test_lines:
        best, best_lab = None, 0
        for lab in range(n_lang):
            score = math.log(lines_of[lab] / total)
            prev = 27
            for ch in text:
                cur = ALPHA.index(ch)
                row = cnt[lab][prev]
                score += math.log((row[cur] + 1) / (sum(row) + 27))
                prev = cur
            if best is None or score > best:
                best, best_lab = score, lab
        out.append(best_lab)
    return out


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
