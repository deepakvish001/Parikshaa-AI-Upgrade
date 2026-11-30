# Treats the route number as text: reverse the 2 characters, then read the text back as a number.
import sys

text = sys.stdin.read().split()[0]
reversed_text = text[1] + text[0]
print(int(reversed_text))   # int() drops a 0 in front, like the depot register
