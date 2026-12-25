import sys


def see_stage(n, p, s, h):
    tallest = 0
    count = 0
    for i in range(n):
        height = h[i] + (s if i >= n - p else 0)  # viz: look
        if height >= tallest:
            count += 1
            tallest = height
    return count


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, p, s = data[0], data[1], data[2]
    print(see_stage(n, p, s, data[3:3 + n]))


main()
