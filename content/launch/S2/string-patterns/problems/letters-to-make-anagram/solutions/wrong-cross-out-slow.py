import sys


# Too slow: for each letter of a, it walks through b to find an equal letter that is not used yet
# and crosses it out. The answer is right, but the work is len(a) * len(b): with two words of
# 400000 letters and nothing in common that is 1.6 * 10^11 steps.
def letters_to_delete(a, b):
    used = [False] * len(b)
    matched = 0
    for c in a:
        for k in range(len(b)):
            if not used[k] and b[k] == c:
                used[k] = True
                matched += 1
                break
    return len(a) + len(b) - 2 * matched


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append(str(letters_to_delete(data[1 + 2 * k], data[2 + 2 * k])))
print("\n".join(out))
