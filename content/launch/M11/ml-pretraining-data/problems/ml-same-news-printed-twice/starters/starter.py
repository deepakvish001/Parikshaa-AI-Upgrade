import sys
import re
import numpy as np


def dedup_pages(pages, k, p):
    pass


def main():
    data = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(data[0])):
        n, k, p = map(int, data[at].split())
        for v in dedup_pages(data[at + 1:at + 1 + n], k, p):
            print(v)
        at += 1 + n


main()
