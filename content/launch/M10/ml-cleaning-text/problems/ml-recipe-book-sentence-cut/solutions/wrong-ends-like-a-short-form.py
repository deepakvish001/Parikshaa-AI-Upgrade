import sys
import numpy as np
import re


def sentence_lengths(text, short_forms):
    short = set(short_forms)
    parts, start = [], 0
    for run in re.finditer("[.?!\u0964]+", text):
        a, b = run.span()
        if b - a == 1 and text[a] == ".":
            if a > 0 and b < len(text) and text[a - 1].isdigit() and text[b].isdigit():
                continue
            left = a
            while left > 0 and text[left - 1].isalpha():
                left -= 1
            if any(text[left:a].lower().endswith(f) for f in short):
                continue
        parts.append(text[start:a])
        start = b
    parts.append(text[start:])
    lengths = []
    for part in parts:
        pieces = re.sub("[,;:()]", " ", part).split()
        lengths.append(sum(1 for p in pieces if re.search("[A-Za-z0-9]", p)))
    lengths = np.array(lengths, dtype=np.int64)
    return lengths[lengths > 0]


def main():
    lines = sys.stdin.read().split("\n")
    for case in range(int(lines[0])):
        short_forms = lines[1 + 2 * case].split()[1:]
        text = lines[2 + 2 * case].replace("\\u0964", "\u0964")
        lengths = [int(x) for x in sentence_lengths(text, short_forms)]
        print(" ".join(map(str, [len(lengths)] + lengths)))


main()
