import sys
import numpy as np


def tidy_line(text, marks):
    for mark in "!#$%&'()*+,-./:;<=>?@[]^_`{|}~":
        text = text.replace(mark, " ")
    return " ".join(text.lower().split())


def main():
    rows = sys.stdin.read().split("\n")
    for i in range(int(rows[0])):
        marks = rows[1 + 2 * i].rstrip("\r")[1:-1]
        text = rows[2 + 2 * i].rstrip("\r")[1:-1]
        print('"%s"' % tidy_line(text, marks))


main()
