# Looks the letter up in a small table of the 3 signal letters.
# A letter that is not a key of the table (small letters too) is INVALID.
import sys

c = sys.stdin.read().split()[0]
table = {"R": "STOP", "Y": "WAIT", "G": "GO"}
if c in table:
    print(table[c])
else:
    print("INVALID")
