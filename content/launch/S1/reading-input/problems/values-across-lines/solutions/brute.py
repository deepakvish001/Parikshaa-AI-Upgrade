# The literal way: walk the input one character at a time and build each number from its digits.
import sys

text = sys.stdin.read()
nums = []
current = ""
for ch in text:
    if ch.isdigit():
        current = current + ch
    elif current != "":
        nums.append(current)
        current = ""
if current != "":
    nums.append(current)
print(nums[0] + " " + nums[1] + " " + nums[2] + " " + nums[3])
