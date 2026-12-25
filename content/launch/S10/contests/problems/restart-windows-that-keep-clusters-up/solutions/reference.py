import sys


def restart_windows(k, clusters):
    # clusters is a list of (s, h). Return the number of windows, or -1.
    total = 0
    need = 0
    for size, keep in clusters:
        room = size - keep
        if room == 0:
            return -1
        total += size
        need = max(need, (size + room - 1) // room)  # viz: one
    return max(need, (total + k - 1) // k)  # viz: all


def main():
    data = list(map(int, sys.stdin.read().split()))
    c, k = data[0], data[1]
    clusters = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(c)]
    print(restart_windows(k, clusters))


main()
