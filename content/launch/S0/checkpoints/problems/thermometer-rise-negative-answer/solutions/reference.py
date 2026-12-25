import sys


data = sys.stdin.read().split()
morning = int(data[0])   # the morning reading is already read
noon = int(data[1])   # the noon reading is already read  # viz: read

rise = noon - morning  # viz: rise
print("Rise:", rise, "degrees")  # viz: show
