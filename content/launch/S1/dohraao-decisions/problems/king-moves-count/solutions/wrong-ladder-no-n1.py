import sys

n, r, c = (int(x) for x in sys.stdin.read().split()[:3])
on_row_end = r == 1 or r == n
on_col_end = c == 1 or c == n
if on_row_end and on_col_end:          # a 1 x 1 board is also a "corner", so it prints 3, not 0
    print(3)
elif on_row_end or on_col_end:
    print(5)
else:
    print(8)
