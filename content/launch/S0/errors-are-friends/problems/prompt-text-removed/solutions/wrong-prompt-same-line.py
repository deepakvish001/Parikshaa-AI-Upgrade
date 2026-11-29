import sys

a = int(sys.stdin.read().split()[0])
print("Enter your age:", end=" ")   # the prompt is moved onto the same line, but it is still printed
print("Age: " + str(a))
