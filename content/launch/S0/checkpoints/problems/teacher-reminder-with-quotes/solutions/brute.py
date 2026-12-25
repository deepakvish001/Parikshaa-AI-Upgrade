import sys


data = sys.stdin.read().split()
name, k = data[0], data[1]
quote = chr(34)
apostrophe = chr(39)
print("Ma" + apostrophe + "am said: " + quote + name + ", bring " + k + " charts." + quote)
