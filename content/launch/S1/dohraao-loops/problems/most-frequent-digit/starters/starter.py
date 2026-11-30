import sys

data = sys.stdin.read().split()
n = int(data[0])   # the ticket number is already read

# yahan likho: for each digit d from 0 to 9, take a fresh copy m = n and count how many digits of m equal d (a do-while loop, so that n = 0 has one digit); keep the digit with the biggest count, and on a tie keep the smaller digit; print the digit and its count
