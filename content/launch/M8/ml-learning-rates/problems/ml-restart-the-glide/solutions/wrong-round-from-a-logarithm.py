import sys
import numpy as np


def glide_again(high, low, first, mult, fade, asked):
    if mult == 1:
        number, place = np.divmod(asked, first)
        size = first
    else:
        begins, sizes, step, size = [], [], 0, first
        furthest = int(asked.max())
        while step <= furthest:
            begins.append(step)
            sizes.append(size)
            step += size
            size *= mult
        begins = np.array(begins, dtype=np.int64)
        number = np.floor(np.log(asked * (mult - 1) / first + 1) / np.log(mult)).astype(np.int64)
        number = np.clip(number, 0, len(begins) - 1)
        place = asked - begins[number]
        size = np.array(sizes, dtype=np.float64)[number]
    above = (high - low) * np.power(float(fade), number.astype(np.float64))
    return number, low + above * (1 + np.cos(np.pi * (place / size))) / 2


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        high, low, first, mult, fade, q = data[at:at + 6]
        at += 6
        asked = np.array(data[at:at + int(q)], dtype=np.int64)
        at += int(q)
        rounds, rates = glide_again(float(high), float(low), int(first), int(mult), float(fade), asked)
        for c, r in zip(rounds.tolist(), rates.tolist()):
            out.append("%d %.9f" % (c, r))
    print("\n".join(out))


main()
