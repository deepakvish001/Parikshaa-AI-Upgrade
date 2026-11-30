import sys

# Plainly correct: follow the rule word for word. Python integers never overflow.
data = sys.stdin.read().split()
t = int(data[0])
answers = []
for i in range(t):
    n = int(data[1 + i])
    moves = 0
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = n - 1
        moves = moves + 1
    answers.append(str(moves))
print("\n".join(answers))
