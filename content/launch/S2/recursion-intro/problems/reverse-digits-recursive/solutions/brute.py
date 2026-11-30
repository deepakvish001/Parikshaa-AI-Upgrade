import sys

# Brute force: reverse the text of the number. Zeros at the end become zeros at the front.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(int(x))[::-1] for x in data[1:1 + t]))
