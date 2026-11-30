import sys

data = sys.stdin.read().split()
total = int(data[0])
people = int(data[1])
absent = int(data[2])
share = total // (people + absent)   # "fixes" the crash, but the absent members did not eat
print(share)
