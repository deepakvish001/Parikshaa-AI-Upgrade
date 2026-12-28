import sys
import re

import numpy as np


def mask_chat(text):
    link = r"(?:https?://|www\.)[^ ]*[^ .,!?]"
    point = "[\U0001F300-\U0001F64F\U0001F680-\U0001F6FF\U0001F900-\U0001F9FF\u2600-\u27BF]"
    unit = point + "[\uFE0F\U0001F3FB-\U0001F3FF]*"
    smiley = unit + "(?:\u200D" + unit + ")*"
    text, smileys = re.subn(smiley, "<emoji>", text)
    text, links = re.subn(link, "<url>", text, flags=re.IGNORECASE)
    return text, links, smileys


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:1 + int(rows[0])]:
        text = re.sub(r"\{([0-9A-F]+)\}", lambda m: chr(int(m.group(1), 16)), row.rstrip("\r"))
        new, links, smileys = mask_chat(text)
        print(links, smileys)
        print("".join(c if ord(c) < 127 else "{%X}" % ord(c) for c in new))


main()
