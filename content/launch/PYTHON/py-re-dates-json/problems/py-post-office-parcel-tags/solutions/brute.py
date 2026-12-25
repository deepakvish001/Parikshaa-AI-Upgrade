import sys


def digits(s):
    return len(s) > 0 and all(c in "0123456789" for c in s)


def read_tag(label):
    word = label.split(" ")[0]
    if "/" not in word:
        return None
    left, _, bag = word.partition("/")
    if len(left) != 7 or left[2] != "-":
        return None
    if not all("A" <= c <= "Z" for c in left[:2]):
        return None
    if not digits(left[3:]) or not digits(bag) or len(bag) > 2:
        return None
    return left[:2], int(left[3:]), int(bag)


data = sys.stdin.read().split("\n")
good = 0
for i in range(int(data[0])):
    t = read_tag(data[1 + i])
    if t is None:
        print("NO")
    else:
        good += 1
        print(t[0], t[1], t[2])
print(f"good={good}")
