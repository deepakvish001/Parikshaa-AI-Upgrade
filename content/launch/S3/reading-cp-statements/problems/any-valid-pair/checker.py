import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test: if the expected line is -1, no pair exists and the output must be -1.
# Otherwise any pair is accepted: 2 integers i < j, both in 1..n, with a_i + a_j = x.


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        data = open(sys.argv[1]).read().split()
        want = open(sys.argv[2]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:  # a broken input or expected file is the checker's own problem
        reject(f"cannot read the files: {e}")
    t = int(data[0])
    pos = 1
    w = 0
    g = 0
    for c in range(1, t + 1):
        n, x = int(data[pos]), int(data[pos + 1])
        a = data[pos + 2:pos + 2 + n]
        pos += 2 + n
        if w >= len(want):
            reject("the expected output is too short")
        exists = want[w] != "-1"
        w += 2 if exists else 1
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        if got[g] == "-1":
            if exists:
                reject(f"test {c}: printed -1, but a pair exists")
            g += 1
            continue
        if not exists:
            reject(f"test {c}: no pair exists, the answer is -1")
        if g + 1 >= len(got):
            reject(f"test {c}: expected 2 indices")
        try:
            i, j = int(got[g]), int(got[g + 1])
        except ValueError:
            reject(f"test {c}: the indices are not integers")
        g += 2
        if not (1 <= i <= n and 1 <= j <= n):
            reject(f"test {c}: an index is outside 1..{n}")
        if not i < j:
            reject(f"test {c}: the indices must satisfy i < j")
        if int(a[i - 1]) + int(a[j - 1]) != x:
            reject(f"test {c}: a_{i} + a_{j} is not {x}")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
