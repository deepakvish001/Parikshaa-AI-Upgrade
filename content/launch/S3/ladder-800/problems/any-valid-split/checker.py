import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test the checker works out from n and d whether a split exists:
# left - right = d with left + right = n(n+1)/2. If none exists, the output must be -1.
# Otherwise any split is accepted: a count k, then k different weights from 1..n
# whose sum is exactly (n(n+1)/2 + d) / 2. Tokens may be split over lines in any way.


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
    w = 0
    g = 0
    for c in range(1, t + 1):
        n, d = int(data[2 * c - 1]), int(data[2 * c])
        total = n * (n + 1) // 2
        exists = d <= total and (total + d) % 2 == 0
        if w >= len(want):
            reject("the expected output is too short")
        if (want[w] != "-1") != exists:
            reject(f"test {c}: the expected output disagrees with the checker")
        w += 1 + (int(want[w]) if exists else 0)
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        tok = got[g]
        g += 1
        if tok == "-1":
            if exists:
                reject(f"test {c}: printed -1, but a split exists")
            continue
        if not exists:
            reject(f"test {c}: no split exists, the answer is -1")
        try:
            k = int(tok)
        except ValueError:
            reject(f"test {c}: the count {tok[:20]!r} is not an integer")
        if not 1 <= k <= n:
            reject(f"test {c}: the count {k} is outside 1..{n}")
        if g + k > len(got):
            reject(f"test {c}: expected {k} weights")
        seen = set()
        s = 0
        for tok in got[g:g + k]:
            try:
                v = int(tok)
            except ValueError:
                reject(f"test {c}: {tok[:20]!r} is not an integer")
            if not 1 <= v <= n:
                reject(f"test {c}: the weight {v} is outside 1..{n}")
            if v in seen:
                reject(f"test {c}: the weight {v} is used twice")
            seen.add(v)
            s += v
        g += k
        if s - (total - s) != d:
            reject(f"test {c}: left - right is {s - (total - s)}, not {d}")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
