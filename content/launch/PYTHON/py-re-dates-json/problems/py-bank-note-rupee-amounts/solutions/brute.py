import sys


def read_note(note):
    count = total = 0
    first = -1
    for i in range(len(note)):
        if note[i:i + 2] != "Rs" or (i > 0 and note[i - 1].isalnum()):
            continue
        j = i + 2
        if j < len(note) and note[j] == " ":
            j += 1
        k = j
        while k < len(note) and note[k] in "0123456789":
            k += 1
        if k > j:
            count += 1
            total += int(note[j:k])
            if first < 0:
                first = i
    return count, total, first


data = sys.stdin.read().split("\n")
for i in range(int(data[0])):
    print(*read_note(data[1 + i]))
