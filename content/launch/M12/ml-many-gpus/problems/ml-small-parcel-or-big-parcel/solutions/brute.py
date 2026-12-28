import sys


def knock_out(k, a, B, c, S):
    time, playing = 0.0, k
    while playing > 1:
        time += a + S / B + c * S
        playing -= playing // 2
    done = 1
    while done < k:
        time += a + S / B
        done += min(done, k - done)
    return time


def circle(k, a, B, c, S):
    time = 0.0
    piece = S / k
    for turn in range(2 * (k - 1)):
        time += a + piece / B
        if turn < k - 1:
            time += c * piece
    return time


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        a, B, c = (float(v) for v in data[at + 2:at + 5])
        at += 5
        for word in data[at:at + m]:
            print("%.6f %.6f" % (knock_out(k, a, B, c, float(word)), circle(k, a, B, c, float(word))))
        at += m
        if k <= 3:
            print("0.000000")
            continue
        lead = circle(k, a, B, c, 0.0) - knock_out(k, a, B, c, 0.0)
        later = circle(k, a, B, c, 1.0) - knock_out(k, a, B, c, 1.0)
        print("%.6f" % (lead / (lead - later)))


main()
