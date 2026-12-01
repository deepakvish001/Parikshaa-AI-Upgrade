import sys

# Run as: checker.py input expected output. The answers are compared word by word,
# ignoring the letter case only: "yes", "Yes" and "YES" are the same answer.
# Anything else, such as "Yes." or "Y", is wrong.
expected = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
if len(got) != len(expected):
    print(f"expected {len(expected)} answers, got {len(got)}")
    sys.exit(1)
for i, (e, g) in enumerate(zip(expected, got), 1):
    if g.upper() not in ("YES", "NO"):
        print(f"answer {i}: {g[:20]!r} is not YES or NO in any letter case")
        sys.exit(1)
    if g.upper() != e.upper():
        print(f"answer {i}: expected {e}, got {g}")
        sys.exit(1)
sys.exit(0)
