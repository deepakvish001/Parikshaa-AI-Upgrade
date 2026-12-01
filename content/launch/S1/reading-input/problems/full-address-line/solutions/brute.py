# The literal way: read one character at a time and keep it,
# until the newline at the end of the line (or the end of the input).
import sys

address = ""
ch = sys.stdin.read(1)
while ch != "\n" and ch != "":
    address = address + ch
    ch = sys.stdin.read(1)
print("Deliver to: " + address)
