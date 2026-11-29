import sys


# Wrong: keeps only letters and throws digits away with the punctuation, so "Rotor 2"
# becomes "rotor" and says YES, though the 2 has no partner.
def is_clean_palindrome(line):
    i, j = 0, len(line) - 1
    while i < j:
        if not line[i].isalpha():
            i += 1
        elif not line[j].isalpha():
            j -= 1
        else:
            if line[i].lower() != line[j].lower():
                return False
            i += 1
            j -= 1
    return True


lines = sys.stdin.read().split("\n")
t = int(lines[0])
print("\n".join("YES" if is_clean_palindrome(lines[1 + k].rstrip("\r")) else "NO" for k in range(t)))
