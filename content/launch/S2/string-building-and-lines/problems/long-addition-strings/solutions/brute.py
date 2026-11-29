import sys

# Brute force: let Python's big integers do the sum (they have no size limit).
sys.set_int_max_str_digits(0)
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(int(data[1 + 2 * k]) + int(data[2 + 2 * k])) for k in range(t)))
