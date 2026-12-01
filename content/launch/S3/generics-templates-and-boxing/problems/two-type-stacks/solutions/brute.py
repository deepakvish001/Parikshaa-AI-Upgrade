import sys

# Plainly correct and slow: every pop builds a new list without the last item.
lines = sys.stdin.read().split("\n")
q = int(lines[0])
nums, words, out = [], [], []
for i in range(1, q + 1):
    parts = lines[i].split()
    if parts[0] == "pushn":
        nums = nums + [int(parts[1])]
    elif parts[0] == "pushw":
        words = words + [parts[1]]
    elif parts[0] == "popn":
        if len(nums) == 0:
            out.append("EMPTY")
        else:
            out.append(str(nums[len(nums) - 1]))
            nums = nums[: len(nums) - 1]
    elif parts[0] == "popw":
        if len(words) == 0:
            out.append("EMPTY")
        else:
            out.append(words[len(words) - 1])
            words = words[: len(words) - 1]
    else:
        out.append(str(len(nums)) + " " + str(len(words)))
print("\n".join(out))
