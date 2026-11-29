# Builds the score line one character at a time, the slow and careful way.
import sys

data = sys.stdin.read().split()
team, runs, wickets = data[0], int(data[1]), int(data[2])
out = []
for ch in team:
    out.append(ch)
out.append(" ")
for ch in str(runs):
    out.append(ch)
out.append("/")
for ch in str(wickets):
    out.append(ch)
sys.stdout.write("".join(out) + "\n")
