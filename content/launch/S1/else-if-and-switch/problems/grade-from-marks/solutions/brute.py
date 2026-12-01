# Checks every band on its own, with both ends written out, like the grade table on the
# report card. It does not rely on the order of the checks at all.
import sys

data = sys.stdin.read().split()
m = int(data[0])
answer = ""
if 90 <= m and m <= 100:
    answer = answer + "A"
if 75 <= m and m <= 89:
    answer = answer + "B"
if 60 <= m and m <= 74:
    answer = answer + "C"
if 33 <= m and m <= 59:
    answer = answer + "D"
if 0 <= m and m <= 32:
    answer = answer + "F"
print(answer)
