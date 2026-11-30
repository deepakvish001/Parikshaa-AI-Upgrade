import sys


def is_valid_roll(s):
    # Return True if s is a valid roll number: exactly 7 characters, 2 digits,
    # 2 capital letters, then 3 digits. Else return False.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        s = data[1 + k].decode()
        out.append("VALID" if is_valid_roll(s) else "INVALID")
    sys.stdout.write("\n".join(out) + "\n")


main()
