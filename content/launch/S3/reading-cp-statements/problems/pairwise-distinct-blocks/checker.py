import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For each test: the number of blocks must equal the smallest number (from the expected
# output), the lengths must be positive and add up to n, and no block may hold a code twice.
# Any split with these properties is accepted.


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        inp = open(sys.argv[1]).read().split()
        want = open(sys.argv[2]).read().split()
    except Exception as e:  # a broken input or expected file is the checker's own problem
        reject(f"cannot read the files: {e}")
    got = open(sys.argv[3]).read().split()
    t = int(inp[0])
    ip, wp, gp = 1, 0, 0
    for c in range(1, t + 1):
        n = int(inp[ip])
        a = inp[ip + 1:ip + 1 + n]
        ip += 1 + n
        best = int(want[wp])
        wp += 1 + best
        if gp >= len(got):
            reject(f"test {c}: the output ended early")
        try:
            k = int(got[gp])
            lens = [int(x) for x in got[gp + 1:gp + 1 + k]]
        except ValueError:
            reject(f"test {c}: a number was expected")
        gp += 1 + k
        if k != best:
            reject(f"test {c}: {k} blocks, but {best} are enough")
        if len(lens) != k:
            reject(f"test {c}: expected {k} lengths")
        if any(x < 1 for x in lens) or sum(lens) != n:
            reject(f"test {c}: the lengths must be positive and add up to n = {n}")
        s = 0
        for b, x in enumerate(lens, 1):
            block = a[s:s + x]
            if len(set(block)) != x:
                reject(f"test {c}: block {b} holds the same code twice")
            s += x
    if gp != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
