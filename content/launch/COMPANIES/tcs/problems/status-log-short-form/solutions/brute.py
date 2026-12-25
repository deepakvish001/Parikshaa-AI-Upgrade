import sys
import re


def main():
    log = sys.stdin.read().strip()
    out = ''
    for match in re.finditer(r'([a-z])\1*', log, re.IGNORECASE):
        run = match.group(0)
        letter = run[0].lower()
        if run != run.lower():
            letter = letter.upper()
        left = len(run)
        while left:
            size = 9 if left > 9 else left
            out += str(size) + letter if size > 2 else letter * size
            left -= size
    print(out)


main()
