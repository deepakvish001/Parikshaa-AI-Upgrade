import sys


# groups[i] is a string of n characters; return (struck, status).
def read_ledger(n, groups, parity):
    row, value = [0] * n, [0] * n
    struck = 0
    for group, p in zip(groups, parity):  # viz: line
        mask = int(group, 2)
        while mask:
            high = mask.bit_length() - 1
            if not row[high]:
                row[high], value[high] = mask, p
                break
            mask ^= row[high]
            p ^= value[high]
        if not mask and p:
            struck += 1
    for i in range(n):
        for j in range(i):
            if row[i] >> j & 1 and row[j]:
                row[i] ^= row[j]
                value[i] ^= value[j]
    status = []
    for j in range(n - 1, -1, -1):
        if row[j] == 1 << j:
            status.append("M" if value[j] else "P")
        else:
            status.append("?")
    return struck, "".join(status)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    struck, status = read_ledger(n, data[2:2 + 2 * m:2], [int(x) for x in data[3:3 + 2 * m:2]])
    print(struck)
    print(status)


main()
