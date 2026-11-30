import sys

data = sys.stdin.read().split()
r, bl = int(data[0]), int(data[1])
print(f"{bl / 6:.1f}")          # overs as a decimal: 47 balls prints 7.8, not 7.5
print(f"{r * 6 / bl:.2f}")
