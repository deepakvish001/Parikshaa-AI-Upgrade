import sys


def count_beats_first(a):
    # Compare every score after box 0 with the first score. Only a strictly bigger score counts.
    first = a[0]
    count = 0
    for i in range(1, len(a)):
        if a[i] > first:  # viz: look
            count += 1  # viz: beat
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(count_beats_first(a)) + "\n")


main()
