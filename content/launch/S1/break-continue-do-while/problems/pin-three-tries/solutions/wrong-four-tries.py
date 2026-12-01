import sys

data = sys.stdin.read().split()
p = int(data[0])
tries = 0
while True:
    tries += 1
    a = int(data[tries])      # after 3 wrong tries this reads a 4th try that is not in the input
    if a == p or tries == 4:  # 4 tries allowed instead of 3
        break
if a == p:
    print("OPEN", tries)
else:
    print("BLOCKED")
