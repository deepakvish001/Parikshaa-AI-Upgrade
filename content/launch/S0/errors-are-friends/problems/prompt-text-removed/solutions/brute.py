# Rewrite from scratch: forget the starter, read the input line and build the slip line by hand.
import sys

text = sys.stdin.readline().strip()
digits = ""
for ch in text:
    if "0" <= ch <= "9":
        digits += ch
sys.stdout.write("Age: " + digits + "\n")
