import sys


# Wrong: looks only for small letters, so a capital letter fills no box.
# "Hello, Holi!" then misses h and says 22 instead of 21.
def count_missing(line):
    seen = [False] * 26
    found = 0
    for ch in line:
        if "a" <= ch <= "z" and not seen[ord(ch) - 97]:
            seen[ord(ch) - 97] = True
            found += 1
    return 26 - found


m = count_missing(sys.stdin.readline().rstrip("\r\n"))
print("YES" if m == 0 else m)
