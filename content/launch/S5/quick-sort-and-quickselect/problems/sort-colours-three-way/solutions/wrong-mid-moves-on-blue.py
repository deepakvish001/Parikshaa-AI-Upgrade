import sys

# Wrong: after swapping a B with s[hi], it also moves mid forward, "like the other branches".
# But the letter that came from hi has never been looked at; if it is an R or a B it is left
# in the wrong place. The string can come out unsorted, and the count differs too.
data = sys.stdin.read().split()
s = list(data[1])
lo, mid, hi, swaps = 0, 0, len(s) - 1, 0
while mid <= hi:
    if s[mid] == "R":
        if lo != mid:
            s[lo], s[mid] = s[mid], s[lo]
            swaps += 1
        lo += 1
        mid += 1
    elif s[mid] == "W":
        mid += 1
    else:
        if mid != hi:
            s[mid], s[hi] = s[hi], s[mid]
            swaps += 1
        hi -= 1
        mid += 1
print("".join(s))
print(swaps)
