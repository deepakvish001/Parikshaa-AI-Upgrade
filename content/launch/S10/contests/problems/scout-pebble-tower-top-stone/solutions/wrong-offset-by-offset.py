def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    row = [int(c) for c in data[2]]
    out = []
    for k in range(q):
        l, r = int(data[3 + 2 * k]) - 1, int(data[4 + 2 * k]) - 1
        d = r - l
        i = d
        top = row[l]
        while i:
            top ^= row[l + i]
            i = (i - 1) & d
        out.append(str(top))
    print("".join(out))


import sys

main()
