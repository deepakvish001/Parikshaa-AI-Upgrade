import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every order the checker decides by itself: packets exist exactly when
# popcount(n) <= k <= n. NO is accepted only when they do not. YES must be followed by m
# (at least 1), then m lines "size count": every size a power of two (1, 2, 4, ...), sizes all
# different, every count at least 1, the counts adding up to k and size * count adding up to n.
# Tokens are read in order; line breaks do not matter.
POS = re.compile(r"[1-9]\d*")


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
    for c in range(t):
        n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        possible = bin(n).count("1") <= k <= n
        if g >= len(got):
            reject(f"order {c + 1}: the output ended early")
        word = got[g]
        g += 1
        if word == "NO":
            if possible:
                reject(f"order {c + 1}: printed NO, but {n} grams fit in {k} packets")
            continue
        if word != "YES":
            reject(f"order {c + 1}: expected YES or NO, got {word[:25]!r}")
        if not possible:
            reject(f"order {c + 1}: printed YES, but {n} grams cannot make exactly {k} packets")
        if g >= len(got) or not POS.fullmatch(got[g]):
            reject(f"order {c + 1}: missing the number of sizes")
        m = int(got[g])
        g += 1
        if m > 31:
            reject(f"order {c + 1}: {m} different sizes is more than possible")
        pairs = got[g:g + 2 * m]
        g += 2 * m
        if len(pairs) != 2 * m:
            reject(f"order {c + 1}: expected {m} size and count pairs")
        seen = set()
        total_k = total_n = 0
        for i in range(m):
            s, q = pairs[2 * i], pairs[2 * i + 1]
            if not POS.fullmatch(s) or not POS.fullmatch(q):
                reject(f"order {c + 1}: {s[:20]!r} {q[:20]!r} is not 2 positive integers")
            s, q = int(s), int(q)
            if s & (s - 1):
                reject(f"order {c + 1}: {s} is not a power of two")
            if s in seen:
                reject(f"order {c + 1}: the size {s} is listed twice")
            seen.add(s)
            total_k += q
            total_n += s * q
        if total_k != k:
            reject(f"order {c + 1}: {total_k} packets, not {k}")
        if total_n != n:
            reject(f"order {c + 1}: the packets weigh {total_n} grams, not {n}")
    if g != len(got):
        reject("extra output after the last order")
    sys.exit(0)


main()
