import sys


# Wrong: thinks every number has one digit, so it reads s[i + 1] and jumps by 2.
# "k12" gives one k, and then the digit 2 is taken as a letter.
def expand_word(s):
    r = ""
    i = 0
    while i + 1 < len(s):
        ch = s[i]
        num = ord(s[i + 1]) - ord("0")
        r += ch * num
        i += 2
    return r


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(expand_word(data[1 + k]) for k in range(t)))
