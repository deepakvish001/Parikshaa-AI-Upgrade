import sys


# Wrong (too slow): for each column j it scans EVERY line, even the lines that have
# no j-th word. With one line of 150000 words and 50000 short lines that is
# 150000 * 50000 checks. Right answers, far too slow.
def columns(lines):
    words = [line.split() for line in lines]
    m = max(len(w) for w in words)
    out = []
    for j in range(m):
        col = []
        for w in words:
            if j < len(w):
                col.append(w[j])
        out.append(" ".join(col))
    return "\n".join(out) + "\n"


data = sys.stdin.read().split("\n")
n = int(data[0])
sys.stdout.write(columns([data[1 + k] for k in range(n)]))
