import sys


def build_report(lines):
    # The length of every line, one per line, then the longest line (the first one on a tie).
    out = []
    best = ""
    for line in lines:
        size = len(line)  # viz: length
        out.append(str(size))
        if size > len(best):
            best = line  # viz: best
    out.append(best)
    return "\n".join(out) + "\n"


def main():
    data = sys.stdin.read().split("\n")
    n = int(data[0])
    lines = []
    for k in range(n):
        lines.append(data[1 + k] if 1 + k < len(data) else "")
    sys.stdout.write(build_report(lines))


main()
