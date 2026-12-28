import sys
import numpy as np


class LetterWindow:
    def __init__(self):
        self.held = bytearray()
        self.need = 0

    def start(self, b, out):
        if b < 128:
            out.append(chr(b))
        elif 194 <= b <= 244:
            self.held.append(b)
            self.need = 2 if b < 224 else 3 if b < 240 else 4
        else:
            out.append("\ufffd")

    def fits(self, b):
        if len(self.held) == 1:
            low = {224: 160, 240: 144}.get(self.held[0], 128)
            high = {237: 159, 244: 143}.get(self.held[0], 191)
            return 128 <= b <= 191
        return 128 <= b <= 191

    def push(self, piece):
        out = []
        for b in piece:
            if not self.held:
                self.start(b, out)
            elif self.fits(b):
                self.held.append(b)
                if len(self.held) == self.need:
                    out.append(self.held.decode("utf-8", errors="replace"))
                    self.held.clear()
            else:
                out.append(self.close())
                self.start(b, out)
        return "".join(out)

    def close(self):
        signs = "\ufffd" * len(self.held)
        self.held.clear()
        return signs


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
