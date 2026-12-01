import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test (n, k) the checker decides by itself: k scooters fit in n slots with no 2 side
# by side exactly when k <= (n + 1) / 2 (rounded down). Then the output must be 1 string of
# exactly n characters, each 0 or 1, with exactly k ones and no 2 ones next to each other.
# Otherwise it must be -1. Tokens are read in order; line breaks do not matter.


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        data = open(sys.argv[1]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:
        reject(f"cannot read the files: {e}")
    t = int(data[0])
    g = 0
    for c in range(1, t + 1):
        n, k = int(data[2 * c - 1]), int(data[2 * c])
        possible = k <= (n + 1) // 2
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        row = got[g]
        g += 1
        if row == "-1":
            if possible:
                reject(f"test {c}: printed -1, but {k} scooters fit in {n} slots")
            continue
        if not possible:
            reject(f"test {c}: {k} scooters never fit in {n} slots, the answer is -1")
        if len(row) != n:
            reject(f"test {c}: the row has {len(row)} characters, not {n}")
        if set(row) - {"0", "1"}:
            reject(f"test {c}: the row may only contain 0 and 1")
        ones = row.count("1")
        if ones != k:
            reject(f"test {c}: the row has {ones} scooters, not {k}")
        pos = row.find("11")
        if pos >= 0:
            reject(f"test {c}: slots {pos + 1} and {pos + 2} both have a scooter")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
