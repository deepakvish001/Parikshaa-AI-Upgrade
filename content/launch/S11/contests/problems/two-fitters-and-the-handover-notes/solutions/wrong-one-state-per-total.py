import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), int(data[1])
    a = [int(v) for v in data[2::2]]
    b = [int(v) for v in data[3::2]]
    states = {a[0]: (0, 0), 0: (b[0], 1)}
    for x, y in zip(a[1:], b[1:]):
        new = {}
        for total, (other, last) in states.items():
            for key, val in ((total + x + (s if last else 0), (other, 0)), (total, (other + y + (0 if last else s), 1))):
                if key not in new or val < new[key]:
                    new[key] = val
        states = new
    print(min(max(t, o) for t, (o, _) in states.items()))


main()
