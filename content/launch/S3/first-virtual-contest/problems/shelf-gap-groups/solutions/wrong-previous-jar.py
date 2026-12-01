import sys

# Bug: sorts, but compares each jar with the PREVIOUS jar instead of the first jar of the
# shelf. Small steps add up: 10, 13, 16 with d = 3 has steps of 3, so it puts all 3 on 1
# shelf, but 16 - 10 = 6 > 3, so 2 shelves are needed. In the samples every shelf happens
# to be short enough, so both samples pass.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, d = int(data[pos]), int(data[pos + 1])
        a = sorted(int(x) for x in data[pos + 2:pos + 2 + n])
        pos += 2 + n
        shelves = 1
        for i in range(1, n):
            if a[i] - a[i - 1] > d:
                shelves += 1
        out.append(str(shelves))
    print("\n".join(out))


main()
