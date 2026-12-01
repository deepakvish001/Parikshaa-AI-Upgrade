import sys

data = sys.stdin.read().split()
n = int(data[0])
print((n + 49) // 100 * 100)     # adds 49, so an amount ending in exactly 50 rounds down
