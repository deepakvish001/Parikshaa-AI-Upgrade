`k` scorer threads **ek hi scoreboard** par ek saath likhte hain. Us par paanch counters hain: `runs`, `wickets`, `balls`, `dots` aur `boundaries`.

**Function `void recordBall(Board& board, int result)` likho.** Wicket ke liye `result` `-1` hai, warna us ball ke runs, `0` se `6`.

- Har call `balls` mein ek jodti hai.
- Wicket `wickets` mein ek jodti hai, aur `balls` ke alawa kuch nahi badalti.
- Warna `result` `runs` mein judta hai. `0` par `dots` mein bhi ek. `4` ya `6` par `boundaries` mein bhi ek.

Har counter ek `Counter` hai. Wo `std::atomic<long long>` jaisa chalta hai: `load`, `store`, `fetch_add`, `++` aur `+=`. Koi update khona nahi chahiye. Baaki program likha hua hai.
