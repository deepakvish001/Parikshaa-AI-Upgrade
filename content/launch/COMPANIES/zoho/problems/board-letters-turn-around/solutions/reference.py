import sys


def fix_notice(s):
    # Return the repaired string.
    letters = []
    digits = []
    for c in s:
        if "a" <= c <= "z":
            letters.append(c)
        elif "A" <= c <= "Z":
            letters.append(chr(ord(c) + 32))
        elif "0" <= c <= "9":
            digits.append(c)
    out = list(s)
    for i in range(len(s)):
        c = s[i]
        if "a" <= c <= "z":
            out[i] = letters.pop()  # viz: put
        elif "A" <= c <= "Z":
            out[i] = chr(ord(letters.pop()) - 32)  # viz: cap
        elif "0" <= c <= "9":
            out[i] = digits.pop()  # viz: num
    return "".join(out)


def main():
    s = sys.stdin.read().split()[0]
    print(fix_notice(s))


main()
