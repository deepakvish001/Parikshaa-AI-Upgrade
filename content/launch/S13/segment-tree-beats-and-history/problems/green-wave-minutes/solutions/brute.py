import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    now = ["RGY".index(c) for c in data[2]]
    at, clock, spans = 3, 0, []
    for _ in range(q):
        kind, t, l, r = map(int, data[at:at + 4])
        spans.append((t - clock, "".join("RGY"[c] for c in now)))
        clock = t
        if kind == 1:
            k = int(data[at + 4])
            for i in range(l - 1, r):
                now[i] = (now[i] + k) % 3
            at += 5
        else:
            total = 0
            for length, row in spans:
                part = row[l - 1:r].replace("Y", "R").split("R")
                total += length * sum(1 for run in part if run)
            print(total)
            at += 4


main()
