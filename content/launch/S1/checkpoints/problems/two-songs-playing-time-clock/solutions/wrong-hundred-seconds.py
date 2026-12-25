import sys
a, b = map(int, sys.stdin.read().split())
total = a + b  # viz: add
minutes = total // 100  # viz: min
seconds = total % 60  # viz: sec
text = str(minutes) + ":" + str(seconds).zfill(2)  # viz: pad
print(text)
