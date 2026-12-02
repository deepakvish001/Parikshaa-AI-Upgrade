import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every case the checker decides by itself whether a string exists. x changes mean x + 1
# runs that alternate between the 2 letters, and every run needs at least 1 letter, so a string
# exists exactly when x <= 2 * min(a, b) (x < a + b is given). If not, the output must be -1.
# Otherwise any string is accepted: only the characters 0 and 1, exactly a zeros and b ones,
# and exactly x positions i with s[i] != s[i + 1]. 1 string per case, separated by whitespace.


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
    if len(got) < t:
        reject(f"expected {t} answers, got {len(got)}")
    if len(got) > t:
        reject("extra output after the last case")
    for c in range(1, t + 1):
        a, b, x = int(data[3 * c - 2]), int(data[3 * c - 1]), int(data[3 * c])
        exists = x <= 2 * min(a, b)
        s = got[c - 1]
        if s == "-1":
            if exists:
                reject(f"case {c}: printed -1, but a train with {x} mixed couplings exists")
            continue
        if not exists:
            reject(f"case {c}: {x} mixed couplings are impossible with {a} and {b} coaches, the answer is -1")
        if len(s) != a + b:
            reject(f"case {c}: the train has {len(s)} coaches, not {a + b}")
        if any(ch not in "01" for ch in s):
            reject(f"case {c}: only 0 and 1 are allowed")
        zeros = s.count("0")
        if zeros != a:
            reject(f"case {c}: {zeros} general coaches (0), not {a}")
        changes = sum(1 for i in range(len(s) - 1) if s[i] != s[i + 1])
        if changes != x:
            reject(f"case {c}: {changes} mixed couplings, not {x}")
    sys.exit(0)


main()
