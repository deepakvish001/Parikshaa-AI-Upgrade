import sys

# Plainly correct: write the number out and count its characters.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(len(str(int(data[1 + i])))) for i in range(t)))
