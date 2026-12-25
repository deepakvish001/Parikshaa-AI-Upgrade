import sys


def main():
    data = sys.stdin.read().split()
    s, k, q = int(data[0]), int(data[1]), int(data[2])
    for i in range(q):
        low, high = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        time, total = s, 0
        while time <= high:
            if time >= low:
                total += 1
            time += k
        print(total)


main()
