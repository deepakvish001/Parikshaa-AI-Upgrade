import sys


def centre_line(line, w):
    # The stars split as evenly as possible; an odd star goes to the right side.
    pad = w - len(line)
    left = pad // 2
    right = pad - left  # viz: pad
    return "*" * left + line + "*" * right


def main():
    lines = sys.stdin.read().split("\n")
    w, t = map(int, lines[0].split())
    out = []
    for k in range(1, t + 1):
        line = lines[k]
        banner = centre_line(line, w)
        out.append(banner)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
