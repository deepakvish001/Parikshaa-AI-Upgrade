Choose at most `k` search hits to show, without copies and without one scheme filling the screen.

"My daughter is in class 9, what can she get?" A helpline's screen shows the same cycle order five times, sent by five districts with two words changed. The hostel and the scholarship, in places 6 to 9, are never seen.

**Write `varied(hits, k, per, same)`.**

- `hits` is the search result, best first: dicts with `id`, `scheme` and `text`.
- `per` is how many hits of one scheme may be **shown** in the first round.
- Two hits are **copies** when the different words that both have are at least `same` percent of all different words of the two. With 3 common words and 6 in all it is exactly 50 percent.

**Round 1.** Take the hits in order. For each one:

1. If it is a copy of a shown hit, of any scheme, it is never shown. Its ID goes into the `also` list of that hit; if there are several, of the one shown **first**.
2. Otherwise, if `per` hits of its scheme are already shown, it **waits**.
3. Otherwise it is shown.

**Round 2**, only if fewer than `k` are shown. Take the waiting hits in order. Step 1 holds again, against everything shown by now; otherwise the hit is shown, whatever its scheme.

In both rounds **stop at once** when `k` hits are shown; later hits are not looked at.

**Return a list of dicts with `id` and `also`, in the order in which they were shown.** The starter's `words(text)` gives the words in small letters, without the marks around them.
