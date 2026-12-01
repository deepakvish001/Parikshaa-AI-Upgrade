import sys


def main():
    lines = sys.stdin.read().split("\n")
    m = int(lines[0])
    count = {}
    for k in range(1, m + 1):
        line = lines[k].lower() + " "      # a space at the end closes the last word of the line
        start = -1                         # where the current run of letters began, or -1
        for i, ch in enumerate(line):
            if "a" <= ch <= "z":
                if start < 0:
                    start = i
            elif start >= 0:
                w = line[start:i]
                said = count.get(w, 0) + 1
                count[w] = said  # viz: word
                start = -1
    best, best_count = "", 0
    for w, c in count.items():
        if c > best_count or (c == best_count and w < best):
            best, best_count = w, c  # viz: best
    sys.stdout.write(f"{best} {best_count}\n{len(count)}\n")


main()
