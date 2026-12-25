import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    normal = [data[2]]
    spikes = 0
    for value in data[3:]:
        if (value - k) * len(normal) > sum(normal):
            spikes += 1
        else:
            normal.append(value)
    print(spikes)


main()
