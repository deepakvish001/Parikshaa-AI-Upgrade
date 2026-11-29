# Never looks at i + j: it flips the tile after every cell, and flips the first tile of every new row.
import sys

r, c = map(int, sys.stdin.read().split())
start = "#"
for i in range(r):
    ch = start
    row = ""
    for j in range(c):
        row += ch
        ch = "." if ch == "#" else "#"
    print(row)
    start = "." if start == "#" else "#"
