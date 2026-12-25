A radio station has one song, written as a string `s` of `n` notes, one lowercase letter for each second. A **tune** is any non-empty run of consecutive notes of the song.

A tune may be heard at several places of the song, and the places may overlap. The **airtime** of a tune is the number of seconds of the song that lie inside **at least one** of its places. A second covered by two places is counted once.

**Find the sum of the airtimes of all different tunes.** Equal tunes found at different places are one tune and are added once.

For example, in `aaaa` the tune `aa` is heard at seconds 1–2, 2–3 and 3–4, so its airtime is `4`.

Write the function `totalAirtime(s)` (in Python and C: `total_airtime`) that returns this sum.
