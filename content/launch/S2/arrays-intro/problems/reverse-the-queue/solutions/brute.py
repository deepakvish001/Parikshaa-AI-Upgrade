import sys

# Brute force: walk the queue from the back with a while loop and collect the tokens as text.
data = sys.stdin.read().split()
n = int(data[0])
tokens = data[1:1 + n]
picked = []
pos = n
while pos >= 1:
    picked.append(tokens[pos - 1])
    pos -= 1
print(" ".join(picked))
