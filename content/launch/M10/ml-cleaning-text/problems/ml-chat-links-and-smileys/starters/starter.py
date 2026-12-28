import sys
import re

import numpy as np


def mask_chat(text):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        text = re.sub(r"\{([0-9A-F]+)\}", lambda m: chr(int(m.group(1), 16)), row.rstrip("\r"))
        new, links, smileys = mask_chat(text)
        print(links, smileys)
        print("".join(c if ord(c) < 127 else "{%X}" % ord(c) for c in new))


main()
