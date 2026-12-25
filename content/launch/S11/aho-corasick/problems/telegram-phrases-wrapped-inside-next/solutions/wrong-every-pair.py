import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    items = sorted(((data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(m)), key=lambda p: len(p[0]))
    done = []
    for word, fee in items:
        middle = word[1:-1]
        best = 0
        for other, total in done:
            if other in middle and total > best:
                best = total
        done.append((word, fee + best))
    print(max(total for _, total in done))


main()
