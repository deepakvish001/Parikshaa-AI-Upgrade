# Counts the papers shown: the student needs 2 out of 2.
import sys

data = sys.stdin.read().split()
a, p = int(data[0]), int(data[1])
shown = a + p
if shown == 2:
    print("ALLOWED")
else:
    print("NOT ALLOWED")
