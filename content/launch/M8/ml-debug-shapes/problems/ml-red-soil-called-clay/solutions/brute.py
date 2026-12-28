import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        b, h, w = int(data[at]), int(data[at + 1]), int(data[at + 2])
        nums = [float(x) for x in data[at + 3:at + 9]]
        mean = {"red": nums[0], "green": nums[1], "blue": nums[2]}
        std = {"red": nums[3], "green": nums[4], "blue": nums[5]}
        at += 9
        place = {"blue": 0, "green": 1, "red": 2}
        print(b, 3, h, w)
        for p in range(b):
            start = at + p * h * w * 3
            for colour in ("red", "green", "blue"):
                plane = []
                for i in range(h * w):
                    v = int(data[start + 3 * i + place[colour]])
                    plane.append("%.8f" % ((v / 255 - mean[colour]) / std[colour]))
                print(" ".join(plane))
        at += b * h * w * 3


main()
