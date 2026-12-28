import sys
import numpy as np


def send_safely(pieces, stops):
    beginnings = {s[:i] for s in stops for i in range(1, len(s))}
    longest = max(len(s) for s in stops) - 1
    held, stopped, out = "", False, []
    for piece in pieces:
        if stopped:
            out.append("")
            continue
        text = held + piece
        first = None
        for s in stops:
            i = text.find(s)
            if i >= 0:
                key = (i + len(s), i)
                if first is None or key < first:
                    first = key
        if first is not None:
            out.append(text[:first[1]])
            held, stopped = "", True
            continue
        cut = len(text)
        for size in range(1, min(longest, len(text)) + 1):
            if text[-size:] in beginnings:
                cut = len(text) - size
                break
        out.append(text[:cut])
        held = text[cut:]
    out.append(held)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        pieces = data[at:at + n]
        at += n
        stops = data[at:at + m]
        at += m
        out = send_safely(pieces, stops)
        print(*[len(s) for s in out])
        print("".join(out) or "(nothing)")


main()
