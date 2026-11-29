import sys

n = int(sys.stdin.read().split()[0])
ones = n % 10
tens = n // 10         # forgets "% 10": for 358 this is 35, not 5
hundreds = n // 100
print(ones * 100 + tens * 10 + hundreds)
