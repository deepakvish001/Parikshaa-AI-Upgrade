# Uses 4 fresh boxes instead of one temp: each new shelf copies from the old shelf on its left.
import sys

data = sys.stdin.read().split()
shelf1, shelf2, shelf3, shelf4 = int(data[0]), int(data[1]), int(data[2]), int(data[3])
new1 = shelf4
new2 = shelf1
new3 = shelf2
new4 = shelf3
print(str(new1) + " " + str(new2) + " " + str(new3) + " " + str(new4))
