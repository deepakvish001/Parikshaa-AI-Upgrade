import sys


def main():
    import sys
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        paid = {}
        for i in range(n):
            key = (data[pos], data[pos + 1])
            paid[key] = paid.get(key, 0) + int(data[pos + 2])
            pos += 3
        for block, student in sorted(paid):
            whole = sum(v for k, v in paid.items() if k[0] == block)
            share = paid[(block, student)] * 100 / whole if whole else 0.0
            print(block, student, "%.2f" % share)


main()
