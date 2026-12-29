`n` plays karne ke offers hain, play `i` ke `fee[i]` milte hain, aur `m` props hain. **Sabse bada possible profit batao:** liye gaye plays ki fees minus kharid aur kiraye par kharch hua saara paisa.

- Zaruraton ki list me `k` entries `(i, j, h)` hain: play `i` ko prop `j` chahiye. Us play ke liye wo `h` me kiraye par mil sakta hai.
- Ya prop `j` ko ek baar `price[j]` me kharid lo, aur phir har play me bina kiraye ke use karo.
- Koi bhi set of offers le sakte ho, ek bhi nahi to bhi theek. Har liye gaye play ko uska har prop milna chahiye.

Function `bestProfit(fee, price, needs)` likho (Python aur C me: `best_profit`) jo ye lautaye.
