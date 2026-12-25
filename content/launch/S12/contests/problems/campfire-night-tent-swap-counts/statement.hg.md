`n` tents ek gole me lage hain, clockwise `0` se `n - 1` tak number wale. `n` scouts, jinke number bhi `0` se `n - 1` hain, andhere me campfire se lautte hain. Har scout ek tent me ghus jaata hai, aur har tent me theek ek scout jaata hai.

Leader kisi scout ko **galat jagah** par maanta hai agar scout `i` tent `i` (apne tent) me hai, ya usse `d` jagah clockwise wale tent me, yaani tent `(i + d) mod n` (apne best friend ki taraf).

**`0` se `n` tak har `m` ke liye wo tareeke gino jinme theek `m` scouts galat jagah par hon.** Har ginti modulo `998244353` print karo.

Function `tentCounts(n, d)` likho (Python aur C me: `tent_counts`) jo `n + 1` gintiyan lautaye.
