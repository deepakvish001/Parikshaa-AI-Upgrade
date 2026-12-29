Report table ki column headings do steps me saaf karo.

1. Pairs `old new` ki list se columns **rename** karo. Saare pairs ek hi pal me lagte hain, isliye do columns naam adla badli bhi kar sakte hain. Jis pair ka `old` column table me nahi hai wo kuch nahi karta.
2. Uske baad har wo column **drop** karo jiska naam drop list me hai. Drop list me **naye** naam hote hain. Jo naam table me nahi hai use ignore karo.

**Function `tidy(df, renames, drops)` likho**, jisme `renames` purane naam se naye naam ki dictionary hai aur `drops` naamon ki list hai. **Wo saaf table return karta hai.** Bache hue columns aur rows ka order wahi rehta hai.
