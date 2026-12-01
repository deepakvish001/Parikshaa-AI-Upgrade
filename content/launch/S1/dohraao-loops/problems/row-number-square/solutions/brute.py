# Builds the whole picture as one big text, cell by cell, by looking at every (row, column)
# pair for each chart and asking "which number goes here?", then prints it in one go.
import sys

n = int(sys.stdin.read().split()[0])
text = ""
for chart in (1, 2):
    for i in range(1, n + 1):
        for j in range(1, n + 1):
            if chart == 1:
                text += str(j)
            else:
                text += str(i)
            if j != n:
                text += " "
        text += "\n"
    if chart == 1:
        text += "\n"
sys.stdout.write(text)
