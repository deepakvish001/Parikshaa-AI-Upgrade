import sys


def expand_word(s):
    # i is the index of a letter. j walks over the digits after it and builds the number,
    # one digit at a time: num = num * 10 + digit. Then the letter is added num times,
    # and the next pair starts at j, where the digits ended.
    r = ""
    n = len(s)
    i = 0
    while i < n:
        ch = s[i]
        j = i + 1
        num = 0
        while j < n and "0" <= s[j] <= "9":
            num = num * 10 + (ord(s[j]) - ord("0"))
            j += 1
        r += ch * num  # viz: pair
        i = j
    return r


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k]
        answer = expand_word(s)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
