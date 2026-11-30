import sys

# Brute force: move every letter one place at a time, k % 26 times, with 'z' -> 'a'.
data = sys.stdin.read().split()
s = data[0]
k = int(data[1])
letters = list(s)
for _ in range(k % 26):
    for i in range(len(letters)):
        if letters[i] == "z":
            letters[i] = "a"
        else:
            letters[i] = chr(ord(letters[i]) + 1)
print("".join(letters))
