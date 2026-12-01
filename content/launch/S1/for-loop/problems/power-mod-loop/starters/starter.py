import sys

MOD = 1000000007
data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])   # friends per person and number of rounds, already read

# yahan likho: with a for loop of b rounds, multiply a result by a and take % MOD every round; print a^b mod 1000000007 (0^0 is 1)
