import sys

# Brute force: add stars one at a time, right side first, then left, then right again,
# until the banner is w wide. Correct, but it builds the line star by star.
lines = sys.stdin.read().split("\n")
w, t = map(int, lines[0].split())
for k in range(1, t + 1):
    banner = lines[k]
    side = "right"
    while len(banner) < w:
        if side == "right":
            banner = banner + "*"
            side = "left"
        else:
            banner = "*" + banner
            side = "right"
    print(banner)
