A song is a string `s` of `n` lowercase letters, and a **tune** is any non-empty run of consecutive letters of it. The **airtime** of a tune is the number of positions of the song that lie inside **at least one** of its places.

**Find the sum of the airtimes of all different tunes.**

- A tune may appear at several places, and the places may overlap. A position covered twice is counted once.
- Equal tunes at different places are one tune and are added once.

For example, in `aaaa` the tune `aa` is at seconds 1–2, 2–3 and 3–4, so its airtime is `4`.

Write the function `totalAirtime(s)` (in Python and C: `total_airtime`) that returns this sum.
