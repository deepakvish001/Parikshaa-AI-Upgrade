import sys
import numpy as np


def guess_stars(member, film, stars, n_members, n_films, ask_member, ask_film):
    damp = 0.5
    mean = stars.mean()
    left = stars - mean
    seen_by = np.bincount(film, minlength=n_films) + damp
    has_seen = np.bincount(member, minlength=n_members) + damp
    habit = np.zeros(n_members)
    quality = np.zeros(n_films)
    for _ in range(80):
        quality = np.bincount(film, weights=left - habit[member], minlength=n_films) / seen_by
        habit = np.bincount(member, weights=left - quality[film], minlength=n_members) / has_seen
    count = np.bincount(film, minlength=n_films)
    average = np.where(count > 0, np.bincount(film, weights=stars, minlength=n_films) / np.maximum(count, 1), mean)
    return average[ask_film]


def main():
    data = sys.stdin.read().split()
    n_members, n_films, n, q = (int(x) for x in data[1:5])
    cards = np.array(data[6:6 + 3 * n], dtype=np.float64).reshape(n, 3)
    asked = np.array(data[6 + 3 * n:6 + 3 * n + 2 * q], dtype=np.int64).reshape(q, 2)
    member, film = cards[:, 0].astype(np.int64), cards[:, 1].astype(np.int64)
    guesses = guess_stars(member, film, cards[:, 2], n_members, n_films, asked[:, 0], asked[:, 1])
    print("\n".join("%.4f" % g for g in guesses))


main()
