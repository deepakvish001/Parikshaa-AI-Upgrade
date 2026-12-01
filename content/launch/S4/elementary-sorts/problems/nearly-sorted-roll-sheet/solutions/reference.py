import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[2:2 + n]]
    # Insertion sort. Every roll is at most k places from its sorted place, so each one
    # shifts past at most k larger rolls: at most n * k shifts in total.
    for i in range(1, n):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key  # viz: place
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
