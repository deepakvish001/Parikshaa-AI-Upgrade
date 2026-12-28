import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        samples, epochs, rate, rule = int(data[at]), int(data[at + 1]), float(data[at + 2]), data[at + 3]
        keep, warm = data[at + 4] == "1", data[at + 5]
        b1, j1, b2, j2 = (int(x) for x in data[at + 6:at + 10])
        k = int(data[at + 10])
        at += 11
        drops = [int(x) for x in data[at:at + k]]
        at += k
        batches, left = divmod(samples, b2)
        if keep and left > 0:
            batches += 1
        steps, left = divmod(batches, j2)
        if left > 0:
            steps += 1
        whole, part = warm.split(".")
        warm_steps = int(whole) * steps
        if part[0] == "5":
            warm_steps += steps // 2 + steps % 2
        times = b2 * j2 / (b1 * j1)
        if rule == "root":
            times = math.sqrt(times)
        shown = ",".join(str(d * steps) for d in drops) or "-"
        print("%.12f epoch=%d warm=%d drops=%s run=%d" % (rate * times, steps, warm_steps, shown, epochs * steps))


main()
