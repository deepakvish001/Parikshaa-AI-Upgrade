import re
import sys


# Wrong (too slow): expands the word in its head, one letter at a time. For every pair it steps
# through all num letters, counting pos up to k. That is k steps, and k can be 10^14.
def kth_char(s, k):
    pos = 0
    for ch, num in re.findall(r"([a-z])([0-9]+)", s):
        for _ in range(int(num)):
            pos += 1
            if pos == k:
                return ch
    return "?"


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(kth_char(data[1 + 2 * q], int(data[2 + 2 * q])) for q in range(t)))
