import sys


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    seen = [(int(data[2 * i + 2]), int(data[2 * i + 3])) for i in range(n)]
    count, smallest = 0, -1
    for a in range(m):
        s = (seen[0][1] - a * seen[0][0]) % m
        for k, v in seen:
            if (s + a * k) % m != v:
                break
        else:
            count += 1
            if smallest < 0 or s < smallest:
                smallest = s
    print(count, smallest)


main()
