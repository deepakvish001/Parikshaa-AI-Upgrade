import sys


# Wrong: on equal length it just keeps the first word given, without checking dictionary order.
def longer_word(a, b):
    if len(b) > len(a):
        return b
    return a


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(longer_word(data[1 + 2 * k], data[2 + 2 * k]) for k in range(t)))
