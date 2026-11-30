# A different way: write n as text and compare the first character with the last,
# the second with the second last, and so on, moving inwards.
import sys

data = sys.stdin.read().split()
text = data[0]
i = 0
j = len(text) - 1
same = True
while i < j:
    if text[i] != text[j]:
        same = False
    i = i + 1
    j = j - 1
if same:
    print("YES")
else:
    print("NO")
