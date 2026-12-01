import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    # Marks are 0..100, so 101 boxes: cnt[v] = how many students got mark v.
    cnt = [0] * 101
    out = []
    for x in marks:
        cnt[x] += 1  # viz: count
    # Walk the boxes from 0 up and write each mark as many times as it was counted.
    for v in range(101):
        if cnt[v] > 0:
            out.extend([v] * cnt[v])  # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
