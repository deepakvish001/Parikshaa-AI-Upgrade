import sys

MAXV = 1000000
cnt = [0] * (MAXV + 1)  # one box per roll number 0..MAXV, so box MAXV exists


def first_repeated(rolls):
    # Walk the scans in order. The first roll whose box reaches 2 is scanned for the
    # second time before any other roll is, so it is the answer.
    for i in range(len(rolls)):
        x = rolls[i]
        cnt[x] += 1
        times = cnt[x]  # viz: scan
        if times == 2:
            return x  # viz: found
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rolls = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(first_repeated(rolls)) + "\n")


main()
