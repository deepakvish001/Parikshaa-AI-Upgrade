# The literal way: take the whole input as text and cut it by hand.
# Everything before the first newline is the shelf; the next line is the title.
import sys

text = sys.stdin.read()
first_newline = text.index("\n")
shelf_digits = text[:first_newline]
rest = text[first_newline + 1:]
if "\n" in rest:
    rest = rest[:rest.index("\n")]
print("Shelf " + shelf_digits + ": " + rest)
