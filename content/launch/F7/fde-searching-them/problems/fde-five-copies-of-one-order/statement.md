"My daughter is in class 9, what can she get?" The screen shows five circulars. All five are the same cycle order, sent again by five district offices with two words changed. The hostel, the scholarship and the free books stand in places 6 to 9, and the caller never hears of them.

`hits` is the search result, best first: dicts with `id`, `scheme` and `text`. You choose at most `k` of them to be **shown**.

- Two hits are **copies** when the different words that both have are at least `same` percent of all the different words that the two have together. With 3 common words and 6 in all it is exactly 50 percent.
- `per` is how many hits of one scheme may be shown in the first round.

**Write `varied(hits, k, per, same)`.**

**Round 1.** Take the hits in order. For each one:

1. If it is a copy of a hit that is already shown, whatever the scheme, it is never shown. Its ID is added to the `also` list of that shown hit; if there are several, to the one that was shown **first**.
2. Otherwise, if `per` hits of its scheme are already shown, it **waits**.
3. Otherwise it is shown.

**Round 2**, only if fewer than `k` are shown after all the hits. Take the waiting hits in order. For each one, step 1 holds again, against everything shown by now; otherwise it is shown, whatever its scheme.

In both rounds **stop at once** when `k` hits are shown; later hits are not looked at any more.

Return a list of dicts with `id` and `also`, in the order in which they were shown. The starter gives you `words(text)`: the words in small letters, without the marks around them. The program around your function reads the cases and prints your list.
