# Turns the number into text, reverses the text, and turns it back into a number,
# which drops the leading zeros that the reversal made (1200 -> "0021" -> 21).
import sys

data = sys.stdin.read().split()
t = int(data[0])
for i in range(1, t + 1):
    print(int(data[i][::-1]))
