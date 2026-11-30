# Take the last digit of the size of each number (abs) and look it up in a list of even digits.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
even_digits = "02468"
a_even = str(abs(a))[-1] in even_digits
b_even = str(abs(b))[-1] in even_digits
if a_even == b_even:
    print("SAME")
else:
    print("DIFFERENT")
