import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test (x, y): a string exists exactly when |x - y| <= 1. The first word must be
# YES or NO in any letter case and must match that. After YES comes 1 word: a string of
# exactly x letters 'a' and y letters 'b' with no 2 equal letters next to each other.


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
        x, y = int(data[2 * c - 1]), int(data[2 * c])
        possible = abs(x - y) <= 1
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        word = got[g].upper()
        g += 1
        if word not in ("YES", "NO"):
            reject(f"test {c}: {got[g - 1][:20]!r} is not YES or NO")
        if word == "NO":
            if possible:
                reject(f"test {c}: printed NO, but a string exists")
            continue
        if not possible:
            reject(f"test {c}: printed YES, but no string exists")
        if g >= len(got):
            reject(f"test {c}: the string is missing")
        s = got[g]
        g += 1
        if len(s) != x + y:
            reject(f"test {c}: the string has length {len(s)}, expected {x + y}")
        if set(s) - {"a", "b"}:
            reject(f"test {c}: the string has letters other than a and b")
        if s.count("a") != x:
            reject(f"test {c}: the string has {s.count('a')} letters a, expected {x}")
        for i in range(len(s) - 1):
            if s[i] == s[i + 1]:
                reject(f"test {c}: positions {i + 1} and {i + 2} hold the same letter")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
