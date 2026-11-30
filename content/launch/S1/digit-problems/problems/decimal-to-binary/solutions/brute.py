# A different way: take the remainders n % 2 (they come out last digit first), keep them in a text,
# and put each new one in front, so the text ends up in the right order.
import sys

data = sys.stdin.read().split()
n = int(data[0])
if n == 0:
    print("0")
else:
    text = ""
    while n > 0:
        text = str(n % 2) + text
        n = n // 2
    print(text)
