import sys


def fail(why):
    print(why)
    sys.exit(1)


def main():
    data = list(map(int, open(sys.argv[1]).read().split()))
    got = open(sys.argv[3]).read().split()
    want = open(sys.argv[2]).read().split()
    at = ref = 0
    for c in range(data[0]):
        n, k = data[1 + 2 * c], data[2 + 2 * c]
        verdict = want[ref]
        ref += 1 + (n if verdict == "YES" else 0)
        if at >= len(got) or got[at] not in ("YES", "NO"):
            fail(f"case {c + 1}: YES or NO expected")
        word = got[at]
        at += 1
        if word == "NO":
            if verdict == "YES":
                fail(f"case {c + 1}: a plan exists")
            continue
        rows = got[at:at + n]
        at += n
        if len(rows) != n or any(len(r) != n or set(r) - {"0", "1"} for r in rows):
            fail(f"case {c + 1}: n strings of n characters 0/1 expected")
        columns = ["".join(x) for x in zip(*rows)]
        out = []
        for i in range(n):
            row = int(rows[i][::-1], 2)
            back = int(columns[i][::-1], 2)
            if row & back or row | back != ((1 << n) - 1) ^ (1 << i):
                fail(f"case {c + 1}: every pair needs exactly one direction")
            out.append(row)
        chiefs = 0
        for v in range(n):
            reach, rest = out[v] | 1 << v, out[v]
            while rest and reach != (1 << n) - 1:
                low = rest & -rest
                reach |= out[low.bit_length() - 1]
                rest -= low
            chiefs += reach == (1 << n) - 1
        if chiefs != k:
            fail(f"case {c + 1}: {chiefs} chiefs, not {k}")
        if verdict == "NO":
            fail(f"case {c + 1}: the reference says NO but this plan works")
    if at != len(got):
        fail("extra output")


main()
