import sys


def main():
    data = sys.stdin.read().split()
    i = 1
    inside, rides = {}, []
    for _ in range(int(data[0])):
        op = data[i]
        if op == "avg":
            a, b = data[i + 1], data[i + 2]
            i += 3
            times = [d for x, y, d in rides if x == a and y == b]
            print("%.6f" % (sum(times) / len(times)))
        else:
            card, station, t = data[i + 1], data[i + 2], int(data[i + 3])
            i += 4
            if op == "in":
                inside[card] = (station, t)
            else:
                start, began = inside.pop(card)
                rides.append((start, station, t - began))


main()
