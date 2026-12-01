import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# 1 word per test case, YES or NO, in any mix of capital and small letters.


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        want = open(sys.argv[2]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:  # a broken expected file is the checker's own problem
        reject(f"cannot read the files: {e}")
    if len(got) != len(want):
        reject(f"expected {len(want)} answers, got {len(got)}")
    for i, (w, g) in enumerate(zip(want, got), 1):
        if g.upper() not in ("YES", "NO"):
            reject(f"answer {i}: {g!r} is neither YES nor NO")
        if g.upper() != w.upper():
            reject(f"answer {i}: expected {w}, got {g}")
    sys.exit(0)


main()
