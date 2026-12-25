import sys

stack = []
for ch in sys.stdin.read().strip():
    if ch != ")":
        stack.append(ch)
        continue
    part = []
    while stack[-1] != "(":
        part.append(stack.pop())
    stack.pop()
    for letter in part:
        stack.append(letter)
print("".join(stack))
