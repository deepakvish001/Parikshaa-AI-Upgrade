# The slow way: throw the starter away and rewrite the program from scratch,
# reading the 2 input lines as they are and building the whole label as one text.
import sys

rows = sys.stdin.read().split("\n")
label = ""
label = label + "City: " + rows[0].strip() + "\n"
label = label + "PIN: " + rows[1].strip() + "\n"
sys.stdout.write(label)
