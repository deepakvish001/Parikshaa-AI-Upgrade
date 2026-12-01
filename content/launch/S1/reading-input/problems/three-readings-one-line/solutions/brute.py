# The literal way: read the input line by line, exactly as it is laid out,
# take each line as text and glue the three lines together with spaces.
import sys

first = sys.stdin.readline().strip()
second = sys.stdin.readline().strip()
third = sys.stdin.readline().strip()
print(first + " " + second + " " + third)
