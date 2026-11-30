# Treats the number as text: copies its 10 digits one by one, never making a number.
import sys

words = sys.stdin.read().split()
digits = ""
for ch in words[0]:
    digits += ch
out = "Call"
out += " "
out += words[1]
out += " at "
out += digits
sys.stdout.write(out + "\n")
