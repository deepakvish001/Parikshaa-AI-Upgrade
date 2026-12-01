# The literal way: never make numbers; cut the line at the space and copy both pieces as text.
import sys

line = sys.stdin.readline()
space = line.index(" ")
phone = line[:space]
pin = line[space + 1:].strip()
print("Phone: " + phone)
print("PIN: " + pin)
