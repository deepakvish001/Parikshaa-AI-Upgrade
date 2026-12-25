import sys


def main():
    data = sys.stdin.buffer.read().split()
    oldest = b2 = b1 = newest = 0
    seen = alarms = 0
    out = []
    for i in range(1, 2 * int(data[0]), 2):
        b = int(data[i])
        k = int(data[i + 1])
        head = k if k < 4 else 4
        for _ in range(head):
            oldest, b2, b1, newest = b2, b1, newest, b
            seen += 1
            if not seen % 3 and oldest != newest % 2:
                alarms += 1
        if k > 4:
            if b > 1:
                alarms += (seen + k - 4) // 3 - seen // 3
            seen += k - 4
        out.append("%02X%02X%02X%02X %d" % (newest, b1, b2, oldest, alarms))
    print("\n".join(out))


main()
