import sys

# Bug: sorts the numbers as strings from big to small. "30" > "3" as strings, so it builds 303
# instead of 330.
data = sys.stdin.read().split()
n = int(data[0])
nums = sorted(data[1:1 + n], reverse=True)
answer = "".join(nums)
if answer[0] == "0":
    answer = "0"
sys.stdout.write(answer + "\n")
