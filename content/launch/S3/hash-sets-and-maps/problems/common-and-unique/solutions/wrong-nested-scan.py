import sys

# Correct answers, but too slow: "x in b" on a list scans the whole list. For 4 * 10^4
# different ids on each side, that is about 2 * 1.6 * 10^9 comparisons.
data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
both, only_a, only_b = [], [], []
for x in sorted(dict.fromkeys(a)):
    (both if x in b else only_a).append(x)
for x in sorted(dict.fromkeys(b)):
    if x not in a:
        only_b.append(x)
sys.stdout.write("\n".join(" ".join(map(str, [len(v)] + v)) for v in (both, only_a, only_b)) + "\n")
