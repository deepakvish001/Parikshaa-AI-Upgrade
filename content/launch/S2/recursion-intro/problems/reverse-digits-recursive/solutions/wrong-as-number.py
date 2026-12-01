import sys

sys.setrecursionlimit(20000)


# Wrong: builds the reversed digits as a NUMBER (acc * 10 + digit) and prints it.
# A number cannot start with zeros, so 1200 prints 21 instead of 0021.
def reverse_number(n, acc):
    if n == 0:
        return acc
    return reverse_number(n // 10, acc * 10 + n % 10)


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(reverse_number(int(x), 0)) for x in data[1:1 + t]))
