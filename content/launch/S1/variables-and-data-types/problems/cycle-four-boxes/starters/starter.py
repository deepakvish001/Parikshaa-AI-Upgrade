import sys

data = sys.stdin.read().split()
shelf1, shelf2, shelf3, shelf4 = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # the 4 shelves are already read

# yahan likho: move every parcel one shelf to the right (shelf4 goes to shelf1) using one temp, then print the 4 shelves
