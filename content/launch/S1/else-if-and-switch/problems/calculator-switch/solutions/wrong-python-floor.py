import sys

data = sys.stdin.read().split()
a, op, b = int(data[0]), data[1], int(data[2])
if (op == "/" or op == "%") and b == 0:
    print("ERROR")
elif op == "+":
    print(a + b)
elif op == "-":
    print(a - b)
elif op == "*":
    print(a * b)
elif op == "/":
    print(a // b)        # Python rounds down: -7 // 2 is -4, but C gives -3
else:
    print(a % b)         # Python's -7 % 2 is 1, but C gives -1
