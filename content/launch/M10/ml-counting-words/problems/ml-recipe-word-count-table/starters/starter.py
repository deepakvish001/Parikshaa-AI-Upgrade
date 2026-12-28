import sys
import numpy as np


def count_table(recipe, word, n_recipes, n_words):
    table = np.zeros((n_recipes, n_words), dtype=np.int64)
    known = word >= 0
    table[recipe[known], word[known]] += 1
    return table


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        m, n_recipes, n_words = (int(x) for x in data[at:at + 3])
        at += 3
        recipe = data[at:at + m].copy()
        at += m
        word = data[at:at + m].copy()
        at += m
        table = count_table(recipe, word, n_recipes, n_words)
        for row in table.tolist():
            print(" ".join(map(str, row)))


main()
