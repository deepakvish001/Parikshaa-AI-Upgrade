import sys

tokens = iter(sys.stdin.read().split())   # all the choices of the input, in order
# int(next(tokens)) gives you the next choice. The read loop is your job.
orders = 0   # how many valid orders
bill = 0     # the total bill in rupees

# yahan likho: Python has no do-while, so use while True and test at the end; read a choice; for 1, 2 or 3 add 1 order and 10, 15 or 20 rupees to the bill; ignore any other choice; break after you read the 0; print orders and bill
