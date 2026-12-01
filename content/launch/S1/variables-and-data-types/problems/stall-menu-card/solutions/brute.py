# Builds the 3 parts of the card one by one, then glues them with " | ".
import sys

data = sys.stdin.read().split()
parts = []
parts.append(data[0])
parts.append("Rs " + str(int(data[1])))
parts.append(data[2])
line = parts[0]
line = line + " | " + parts[1]
line = line + " | " + parts[2]
sys.stdout.write(line + "\n")
