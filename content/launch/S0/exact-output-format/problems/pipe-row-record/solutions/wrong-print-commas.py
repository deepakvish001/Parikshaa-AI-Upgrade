import sys

data = sys.stdin.read().split()
roll, name, marks = int(data[0]), data[1], int(data[2])
print("| Roll | Name | Marks |")
print("| ", roll, " | ", name, " | ", marks, " |")   # print adds its own space between items, so every gap gets 2 spaces
