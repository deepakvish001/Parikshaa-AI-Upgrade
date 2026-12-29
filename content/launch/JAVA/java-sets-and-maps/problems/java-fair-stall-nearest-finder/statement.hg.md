Ek seedhi lane ke stalls ke liye class `StallLane` likho.

- `void open(int pos, String name)`: metre `pos` par `name` stall khulta hai; wahan pehle wala badal jaata hai.
- `void close(int pos)`: `pos` wala stall band; na ho to kuch nahi.
- `String find(int x, int r)`: `x` ke sabse paas wala khula stall jiski doori zyada se zyada `r`. Tie mein chhoti position wala. Koi paas na ho to `"none"`.

Program events padhta hai aur har `find` ka jawab print karta hai.
