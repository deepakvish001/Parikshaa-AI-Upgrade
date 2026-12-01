import sys

data = sys.stdin.read().split()
n = int(data[0])                          # viz: read
steps = 0
while n != 1 and n != 4:
    s = 0                                 # a fresh sum for every step
    m = n                                 # take the digits of a copy
    while m > 0:
        d = m % 10
        s += d * d
        m //= 10
    n = s
    steps += 1                            # viz: step
if n == 1:
    word = "HAPPY"
else:
    word = "SAD"
print(word, steps)                        # viz: answer
