import sys

# Brute force: make the whole line small, then ask for each of the 26 letters whether it is in it.
line = sys.stdin.readline().rstrip("\r\n").lower()
missing = sum(1 for ch in "abcdefghijklmnopqrstuvwxyz" if ch not in line)
print("YES" if missing == 0 else missing)
