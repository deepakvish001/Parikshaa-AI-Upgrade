import sys


# Wrong: adds "-" after EVERY copy, the last one too, so each line ends with a dash.
def repeat_pattern(w, k):
    r = ""
    for _ in range(k):
        r += w + "-"
    return r


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(repeat_pattern(data[1 + 2 * q], int(data[2 + 2 * q])))
sys.stdout.write("\n".join(out) + "\n")
