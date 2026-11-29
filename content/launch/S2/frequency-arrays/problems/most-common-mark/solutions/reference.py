import sys


def most_common_mark(marks):
    # Marks are 0 to 100, so 101 boxes. Then walk the boxes from small to large
    # and keep the first box with the biggest count: strict > keeps the smallest mark on a tie.
    cnt = [0] * 101
    for i in range(len(marks)):
        x = marks[i]
        cnt[x] += 1  # viz: count
    best = 0
    for v in range(1, 101):
        if cnt[v] > cnt[best]:
            best = v  # viz: better
    return best, cnt[best]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    mark, count = most_common_mark(marks)
    sys.stdout.write(str(mark) + " " + str(count) + "\n")


main()
