# A different way: write the number as text and check each character against the list of even digits.
import sys

data = sys.stdin.read().split()
text = str(int(data[0]))        # "0" for 0, so 0 gets its one even digit with no special case
even = 0
odd = 0
for ch in text:
    if ch in "02468":
        even = even + 1
    else:
        odd = odd + 1
print(even, odd)
