## Problem

**How do you keep copies by genre and then by title, so that both can be asked about quickly?**

```text
Input              Output
7                  2 anari
1 comedy dhoom 1   yes
1 comedy anari 2   no
3 comedy           1
2 comedy anari     0 -
2 horror raat
4
3 horror
```

Comedy holds `anari` and `dhoom`, so the first answer is `2 anari`. Lending one `anari` leaves a copy. Horror was never added, so lending fails, only one genre exists, and looking gives `0 -`.

## Understand The Problem

- A film is named by the pair of genre and title.
- A title with no copy is as good as absent, and so is a genre with no title.
- Only `add` may create entries.

> **Note:** the size of the inner map is the answer only if it holds no dead titles.

## Coming Up With The Solution

### Example 1: the last copy leaves

Add one `raaz` under `thriller`. The outer map has one key, whose value is a map with one key. Lend `raaz`: the count drops to zero, so erase `raaz` from the inner map. That map is now empty, so erase `thriller` too. `genres()` is `0`, and `look` of `thriller` finds nothing.

**Why this example?** forgetting either erase leaves a ghost that is still counted.

### Brute force

Keep a list of all films and walk it for every question about a genre. It is correct, but `60000` requests can mean close to a thousand million steps.

### Optimal

Use `map<string, map<string, int>>`. The outer key is the genre, the inner key the title. `add` may use `shelf[genre][title]`, because creating is wanted there. `lend` and `look` use `find`, which never inserts. After the last copy goes, erase the title, and erase the genre if its map is empty. The inner map is sorted, so its `begin()` is the first title, and its `size()` is the number of titles.

## Writing The Solution

Make one `FilmShelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: writing `if (shelf[genre][title] == 0)` to check for a copy. The check itself creates the genre.

**Use `[]` to create and `find` to look.**
