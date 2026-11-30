# A different way: write the number as text, drop every "0" character, and read the rest back.
import sys

data = sys.stdin.read().split()
n = int(data[0])
print(int(str(n).replace("0", "")))
