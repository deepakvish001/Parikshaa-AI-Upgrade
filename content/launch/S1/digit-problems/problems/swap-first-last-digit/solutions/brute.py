# A different way: write the number as text, swap the first and the last character, and read it back.
# int() drops a leading 0 by itself: "021" becomes 21.
import sys

data = sys.stdin.read().split()
s = str(int(data[0]))
if len(s) == 1:
    print(s)
else:
    print(int(s[-1] + s[1:-1] + s[0]))
