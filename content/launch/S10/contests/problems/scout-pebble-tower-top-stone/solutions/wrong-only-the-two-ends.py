def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    row = data[2]
    out = []
    for k in range(q):
        l, r = int(data[3 + 2 * k]), int(data[4 + 2 * k])
        out.append(row[l - 1] if l == r else str(int(row[l - 1]) ^ int(row[r - 1])))
    print("".join(out))


import sys

main()
