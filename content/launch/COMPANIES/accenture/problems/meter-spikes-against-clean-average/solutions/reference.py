import sys


def count_spikes(k, use):
    total, days, spikes = use[0], 1, 0
    for value in use[1:]:
        if value * days > total + k * days:
            spikes += 1  # viz: spike
        else:
            total, days = total + value, days + 1  # viz: keep
    return spikes


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(count_spikes(data[1], data[2:]))


main()
