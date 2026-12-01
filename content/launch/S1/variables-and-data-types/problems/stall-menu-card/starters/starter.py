import sys

data = sys.stdin.read().split()
item = data[0]          # the dish name is already read
price = int(data[1])    # the price is already read
kind = data[2]          # the type letter, V or N, is already read

# yahan likho: print the card, like Samosa | Rs 15 | V
