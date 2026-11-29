# The literal way: no score box at all, print each input straight from its own variable.
import sys

data = sys.stdin.read().split()
oldScore = data[0]
newScore = data[1]
lines = []
lines.append("Before: " + oldScore)
lines.append("After: " + newScore)
sys.stdout.write(lines[0] + "\n" + lines[1] + "\n")
