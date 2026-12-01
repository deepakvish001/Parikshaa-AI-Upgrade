import sys

# Plainly correct: turn each output into a list of cleaned lines (spaces at the end removed),
# pad the shorter list with None ("no such line"), and walk both lists together.
lines = sys.stdin.read().split("\n")
pos = 1
answer = "ALL MATCH"
for t in range(1, int(lines[0]) + 1):
    outputs = []
    for _ in range(2):
        count = int(lines[pos])
        outputs.append([s.rstrip(" ") for s in lines[pos + 1:pos + 1 + count]])
        pos += 1 + count
    brute, fast = outputs
    size = max(len(brute), len(fast))
    brute += [None] * (size - len(brute))
    fast += [None] * (size - len(fast))
    diffs = [j for j in range(size) if brute[j] != fast[j]]
    if diffs:
        j = diffs[0]
        show = lambda s: "missing" if s is None else "[" + s + "]"
        answer = f"DIFF test {t} line {j + 1}\nbrute: {show(brute[j])}\nfast: {show(fast[j])}"
        break
print(answer)
