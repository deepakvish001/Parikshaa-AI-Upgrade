import sys


def label_rooms(first, s):
    digits = int(__import__("math").log10(first)) + 1
    edge = 10 ** digits
    room = first
    count = 0
    while True:
        take = min(edge - room, s // digits)
        count += take  # viz: block
        s -= take * digits
        if room + take < edge:
            return count, s
        room = edge
        edge *= 10
        digits += 1


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        count, left = label_rooms(int(data[1 + 2 * i]), int(data[2 + 2 * i]))
        out.append(f"{count} {left}")
    print("\n".join(out))


main()
