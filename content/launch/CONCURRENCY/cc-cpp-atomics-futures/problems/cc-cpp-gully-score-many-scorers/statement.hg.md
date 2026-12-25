Ek cricket club mein `k` scorers hain. Har scorer ek thread hai, aur sab **ek hi scoreboard** par ek saath likhte hain. Board par paanch counters hain: `runs`, `wickets`, `balls`, `dots` aur `boundaries`.

**Function `void recordBall(Board& board, int result)` likho.** Wicket ke liye `result` `-1` hota hai, warna us ball par bane runs, `0` se `6`.

- Har call `balls` mein ek jodti hai.
- Wicket `wickets` mein ek jodti hai, aur `balls` ke alawa kuch nahi badalti.
- Warna `result` `runs` mein judta hai. `0` par `dots` mein bhi ek judta hai. `4` ya `6` par `boundaries` mein bhi ek judta hai.

Har counter ek `Counter` hai. Wo `std::atomic<long long>` jaisa chalta hai: usmein `load`, `store`, `fetch_add`, `++` aur `+=` hain. Koi bhi update khona nahi chahiye. Baaki program likha hua hai.
