import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test the expected line starts with the largest number of gifts k. The output must give
# the same k and then k different positions in 1..n whose prices add up to at most B (any order).


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        data = open(sys.argv[1]).read().split()
        want = open(sys.argv[2]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:
        reject(f"cannot read the files: {e}")
    t = int(data[0])
    pos = 1
    w = 0
    g = 0
    for c in range(1, t + 1):
        n, B = int(data[pos]), int(data[pos + 1])
        p = data[pos + 2:pos + 2 + n]
        pos += 2 + n
        if w >= len(want):
            reject("the expected output is too short")
        k = int(want[w])
        w += 1 + k
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        try:
            kk = int(got[g])
        except ValueError:
            reject(f"test {c}: the count is not an integer")
        if kk != k:
            reject(f"test {c}: printed {kk} gifts, the largest possible number is {k}")
        if g + 1 + k > len(got):
            reject(f"test {c}: expected {k} positions")
        try:
            idx = [int(x) for x in got[g + 1:g + 1 + k]]
        except ValueError:
            reject(f"test {c}: a position is not an integer")
        g += 1 + k
        if any(not 1 <= i <= n for i in idx):
            reject(f"test {c}: a position is outside 1..{n}")
        if len(set(idx)) != k:
            reject(f"test {c}: a gift is chosen twice")
        if sum(int(p[i - 1]) for i in idx) > B:
            reject(f"test {c}: the chosen gifts cost more than {B}")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
