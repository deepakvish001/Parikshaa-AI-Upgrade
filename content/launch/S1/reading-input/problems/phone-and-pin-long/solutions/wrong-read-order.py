# Reads the 2 numbers in the wrong order: the PIN first.
import sys

data = sys.stdin.read().split()
pin = int(data[0])
phone = int(data[1])
print("Phone: " + str(phone))
print("PIN: " + str(pin))
