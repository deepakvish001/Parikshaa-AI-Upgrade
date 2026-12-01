import sys

data = sys.stdin.read().split()
b = int(data[0])
x = int(data[1])   # the base b and the number x (its digits are the digits written in base b) are already read

# yahan likho: turn x into base 10: take digits from the right with % 10, add digit * place, and multiply place by b each round; print the value
