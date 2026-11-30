# A different way: let Python write each number in binary as text ("0b101" for 5)
# and count the "1" characters in it.
import sys

n = int(sys.stdin.read().split()[0])
total = 0
for i in range(1, n + 1):
    total += bin(i).count("1")
print(total)
