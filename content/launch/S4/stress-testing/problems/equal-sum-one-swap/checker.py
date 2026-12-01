import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# The checker decides by itself from the input: it computes whether any swap works. If none
# works, the only accepted output is -1. If one works, any pair i j (1 <= i <= n, 1 <= j <= m)
# is accepted when swapping a[i] and b[j] makes the 2 totals equal. Tokens are read in order;
# line breaks do not matter. The expected file is not used.
INT = re.compile(r"-?(0|[1-9][0-9]*)")


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        data = open(sys.argv[1]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:
        reject(f"cannot read the files: {e}")
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    sa, sb = sum(a), sum(b)
    possible = False
    if (sa - sb) % 2 == 0:
        d = (sa - sb) // 2
        bs = set(b)
        possible = any(x - d in bs for x in a)
    if not got:
        reject("the output is empty")
    if not all(INT.fullmatch(t) for t in got):
        reject("the output has a token that is not an integer")
    if got == ["-1"]:
        if possible:
            reject("printed -1, but a swap that makes the totals equal exists")
        sys.exit(0)
    if len(got) != 2:
        reject(f"expected 2 integers i j or -1, got {len(got)} tokens")
    i, j = int(got[0]), int(got[1])
    if not 1 <= i <= n:
        reject(f"i = {i} is outside 1..{n}")
    if not 1 <= j <= m:
        reject(f"j = {j} is outside 1..{m}")
    if sa - a[i - 1] + b[j - 1] != sb - b[j - 1] + a[i - 1]:
        reject(f"swapping a[{i}] = {a[i - 1]} and b[{j}] = {b[j - 1]} gives totals {sa - a[i - 1] + b[j - 1]} and {sb - b[j - 1] + a[i - 1]}")
    sys.exit(0)


main()
