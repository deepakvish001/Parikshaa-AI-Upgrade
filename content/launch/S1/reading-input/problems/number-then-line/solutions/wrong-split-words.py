# Reads every piece with split() and takes the second piece as the title.
# split() breaks the title at its spaces, so only the first word is kept.
import sys

data = sys.stdin.read().split()
shelf = int(data[0])
title = data[1]
print("Shelf " + str(shelf) + ": " + title)
