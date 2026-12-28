import sys


def past_average(meter, day, units, w, empty):
    answer = []
    for i in range(len(meter)):
        total, count = 0.0, 0
        for k in range(len(meter)):
            if meter[k] == meter[i] and day[i] - w <= day[k] <= day[i] - 1:
                total += units[k]
                count += 1
        answer.append(total / count if count else empty)
    return answer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, w, empty = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        meter = [int(x) for x in data[at:at + 3 * n:3]]
        day = [int(x) for x in data[at + 1:at + 3 * n:3]]
        units = [float(x) for x in data[at + 2:at + 3 * n:3]]
        at += 3 * n
        print(" ".join("%.6f" % x for x in past_average(meter, day, units, w, empty)))


main()
