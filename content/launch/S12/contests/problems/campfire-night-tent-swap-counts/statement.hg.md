**`0` se `n` tak har `m` ke liye `n` scouts ko `n` tents me rakhne ke wo tareeke gino jinme theek `m` scouts galat jagah par hon.** Har ginti modulo `998244353` print karo.

- Tents ek gole me hain, clockwise `0` se `n - 1` tak number wale. Scouts ke number bhi `0` se `n - 1` hain.
- Har tent me theek ek scout jaata hai.
- Scout `i` **galat jagah** par hai agar wo tent `i` (apne tent) me hai, ya usse `d` jagah clockwise wale tent me, yaani tent `(i + d) mod n`.

Function `tentCounts(n, d)` likho (Python aur C me: `tent_counts`) jo `n + 1` gintiyan lautaye.
