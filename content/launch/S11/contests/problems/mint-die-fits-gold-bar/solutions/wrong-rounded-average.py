import sys


def fit_positions(bar, die):
    # Return the positions (from 1, increasing) where the die fits on the bar.
    n, m = len(bar), len(die)

    def pack(values):
        return int.from_bytes(array("I", values).tobytes(), "little")

    def times(x, y):
        out = array("I")
        out.frombytes((x * y).to_bytes(4 * (n + m), "little"))
        return out

    back = die[::-1]
    t0 = pack([1 if v else 0 for v in bar])
    t1 = pack(bar)
    t2 = pack([v * v for v in bar])
    p0 = pack([1 if v else 0 for v in back])
    p1 = pack(back)
    p2 = pack([v * v for v in back])
    count = times(t0, p0)
    a, b = times(t1, p0), times(t0, p1)
    c, d, e = times(t2, p0), times(t1, p1), times(t0, p2)
    found = []
    for i in range(n - m + 1):
        at = i + m - 1
        k = count[at]
        total = a[at] - b[at]
        squares = c[at] - 2 * d[at] + e[at]
        depth = round(total / k) if k else 0
        if squares - 2 * depth * total + k * depth * depth < max(k, 1):
            found.append(i + 1)
    return found


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    found = fit_positions(data[2:2 + n], data[2 + n:2 + n + m])
    print(len(found))
    if found:
        print(*found)


from array import array
main()
