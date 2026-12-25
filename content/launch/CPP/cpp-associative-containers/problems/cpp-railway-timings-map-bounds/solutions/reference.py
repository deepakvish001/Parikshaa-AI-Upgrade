import sys
from bisect import bisect_left, bisect_right


def main():
    data = sys.stdin.read().split()
    pos = 1
    times = []
    train = {}
    out = []
    for _ in range(int(data[0])):
        kind = data[pos]
        a = int(data[pos + 1])
        pos += 2
        if kind == "1":
            if a not in train:
                times.insert(bisect_left(times, a), a)
            train[a] = data[pos]
            pos += 1
        elif kind == "5":
            b = int(data[pos])
            pos += 1
            left = bisect_left(times, a)
            right = bisect_right(times, b)
            for t in times[left:right]:
                del train[t]
            out.append(right - left)
            del times[left:right]
        else:
            if kind == "2":
                i = bisect_left(times, a)
            elif kind == "3":
                i = bisect_right(times, a)
            else:
                i = bisect_right(times, a) - 1
            out.append(train[times[i]] if 0 <= i < len(times) else -1)
    out.append(len(times))
    print("\n".join(map(str, out)))


main()
