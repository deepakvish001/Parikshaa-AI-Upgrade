import sys


# Wrong: lowercases both words first, so meera and Meera look SAME, but capital M and
# small m are different characters.
def same_word(a, b):
    return a.lower() == b.lower()


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append("SAME" if same_word(data[1 + 2 * k], data[2 + 2 * k]) else "DIFFERENT")
print("\n".join(out))
