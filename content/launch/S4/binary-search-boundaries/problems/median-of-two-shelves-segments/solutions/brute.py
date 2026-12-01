import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    A = [int(x) for x in data[3:3 + n]]
    B = [int(x) for x in data[3 + n:3 + n + m]]
    out = []
    pos = 3 + n + m
    for _ in range(q):
        l1, r1, l2, r2 = (int(x) for x in data[pos:pos + 4])
        pos += 4
        picked = sorted(A[l1 - 1:r1] + B[l2 - 1:r2])
        med = picked[(len(picked) + 1) // 2 - 1]
        out.append(f"{med} {picked.count(med)}")
    sys.stdout.write("\n".join(out) + "\n")


main()
