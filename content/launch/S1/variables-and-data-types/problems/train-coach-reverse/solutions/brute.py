# Writes the new train down position by position: new position 1 is old position 4, and so on.
import sys

old = sys.stdin.read().split()
new = ["", "", "", ""]
new[0] = old[3]
new[1] = old[2]
new[2] = old[1]
new[3] = old[0]
sys.stdout.write(new[0] + " " + new[1] + " " + new[2] + " " + new[3] + "\n")
