import sys


def columns(lines):
    # Column j holds the j-th word of every line that has one, in line order.
    # Each word is added to its column once, so lines with few words cost little.
    cols = []
    for line in lines:
        words = line.split()
        for j in range(len(words)):
            if j == len(cols):
                cols.append([words[j]])  # viz: new
            else:
                cols[j].append(words[j])  # viz: add
    out = []
    for col in cols:
        out.append(" ".join(col))
    return "\n".join(out) + "\n"


def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0])
    lines = []
    for k in range(n):
        lines.append(data[1 + k] if 1 + k < len(data) else "")
    sys.stdout.write(columns(lines))


main()
