import sys
import numpy as np


class LetterWindow:
    def __init__(self):
        pass
    def push(self, piece):
        return ""
    def close(self):
        return ""


def show(text):
    print(*([len(text)] + [ord(ch) for ch in text]))


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64).tolist()
    at = 1
    for _ in range(data[0]):
        m = data[at]
        at += 1
        window = LetterWindow()
        for _ in range(m):
            show(window.push(bytes(data[at + 1:at + 1 + data[at]])))
            at += 1 + data[at]
        show(window.close())


main()
