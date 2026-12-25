import math
import sys


def main():
    data = sys.stdin.read().split()
    seen = {}
    out = []
    for word in data[1:1 + int(data[0])]:
        x = float(word)
        if math.isnan(x):
            key = "nan"
        elif x == 0:
            key = "minus" if math.copysign(1.0, x) < 0 else "plus"
        else:
            key = x
        seen[key] = seen.get(key, 0) + 1
        out.append(seen[key])
    print(" ".join(map(str, out)))
    print(len(seen))


main()
