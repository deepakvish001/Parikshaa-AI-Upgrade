import sys


# Wrong: counts the words of each line (split()), not its characters,
# so "Dal  rice" gives 2 instead of 9 and the longest line is the one with most words.
def build_report(lines):
    out = []
    best = ""
    for line in lines:
        size = len(line.split())
        out.append(str(size))
        if size > len(best.split()):
            best = line
    out.append(best)
    return "\n".join(out) + "\n"


data = sys.stdin.read().split("\n")
n = int(data[0])
lines = [data[1 + k] if 1 + k < len(data) else "" for k in range(n)]
sys.stdout.write(build_report(lines))
