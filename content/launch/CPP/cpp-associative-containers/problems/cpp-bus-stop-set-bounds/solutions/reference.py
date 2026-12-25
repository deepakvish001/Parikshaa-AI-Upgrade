import sys
from bisect import bisect_left, bisect_right


def main():
    data = list(map(int, sys.stdin.read().split()))
    stops = []
    out = []
    for i in range(data[0]):
        t, x = data[1 + 2 * i], data[2 + 2 * i]
        low = bisect_left(stops, x)
        found = low < len(stops) and stops[low] == x
        if t == 1:
            if not found:
                stops.insert(low, x)
        elif t == 2:
            if found:
                del stops[low]
        else:
            high = bisect_right(stops, x)
            a = stops[low] if low < len(stops) else -1
            b = stops[high] if high < len(stops) else -1
            c = stops[low - 1] if low > 0 else -1
            out.append(f"{a} {b} {c}")
    out.append(str(len(stops)))
    print("\n".join(out))


main()
