import sys
import numpy as np


def memory_bill(tape):
    pass


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        n = int(lines[at])
        tape = []
        for text in lines[at + 1:at + 1 + n]:
            w = text.split()
            rest = tuple(int(x) for x in w[1:])
            tape.append((w[0], (), rest) if w[0] in ("leaf", "data") else (w[0], rest, None))
        at += n + 1
        held, total, most = memory_bill(tape)
        print(total, most)
        print(" ".join(map(str, held)) if len(held) else "-")


main()
