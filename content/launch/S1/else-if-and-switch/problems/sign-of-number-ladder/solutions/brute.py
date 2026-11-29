# Never turns the text into a number: it only looks at the characters.
# A minus sign in front means negative, the text "0" means zero, anything else is positive.
import sys

text = sys.stdin.read().split()[0]
if text[0] == "-":
    print("NEGATIVE")
elif text == "0":
    print("ZERO")
else:
    print("POSITIVE")
