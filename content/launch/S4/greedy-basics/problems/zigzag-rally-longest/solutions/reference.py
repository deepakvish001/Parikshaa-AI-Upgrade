import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]
    count = 1   # the first checkpoint is always chosen
    last = 0    # direction of the last chosen step: 1 up, -1 down, 0 none yet
    end = h[0]  # height of the last chosen checkpoint
    for i in range(1, n):
        if h[i] == h[i - 1]:
            continue   # a flat step is neither up nor down
        s = 1 if h[i] > h[i - 1] else -1
        if s != last:
            count += 1
            last = s
            end = h[i]   # viz: turn
        else:
            end = h[i]   # viz: slide
    sys.stdout.write(str(count) + "\n")


main()
