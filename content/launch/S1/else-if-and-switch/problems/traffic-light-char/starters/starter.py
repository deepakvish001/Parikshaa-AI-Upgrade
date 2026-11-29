import sys

data = sys.stdin.read().split()
c = data[0]   # the signal letter is already read (a string of length 1)

# yahan likho: Python has no classic switch, so use an if / elif ladder: R STOP, Y WAIT, G GO, anything else (small letters too) INVALID
