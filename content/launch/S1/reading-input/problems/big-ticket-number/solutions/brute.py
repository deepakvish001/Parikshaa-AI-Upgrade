# The literal way: never make a number. Take the line as text, cut it at the space,
# and print the two pieces the other way round. The ticket stays a row of digits.
import sys

text = sys.stdin.readline().rstrip("\n")
space = text.index(" ")
ticket_digits = text[:space]
name = text[space + 1:]
print(name + " holds ticket " + ticket_digits)
