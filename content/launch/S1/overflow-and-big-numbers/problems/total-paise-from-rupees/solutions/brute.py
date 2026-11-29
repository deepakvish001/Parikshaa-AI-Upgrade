# Times 100 in base 10 just writes 2 zeros at the end, so work on the digits as text.
import sys

digits = sys.stdin.read().split()[0]
print(digits + "00")
