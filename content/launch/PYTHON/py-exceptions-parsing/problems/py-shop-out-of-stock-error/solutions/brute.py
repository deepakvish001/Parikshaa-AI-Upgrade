import sys

words = sys.stdin.read().split()
n, q = int(words[0]), int(words[1])
have = {}
for i in range(n):
    have[words[2 + 2 * i]] = int(words[3 + 2 * i])
failed = []
for j in range(q):
    name = words[2 + 2 * n + 2 * j]
    want = int(words[3 + 2 * n + 2 * j])
    left = have[name] if name in have else 0
    if want > left:
        print(name + ": wanted " + str(want) + ", left " + str(left))
        failed.append((name, want - left))
    else:
        have[name] = left - want
        print("ok", have[name])
for name, short in failed:
    print(name, short)
print("errors", len(failed))
