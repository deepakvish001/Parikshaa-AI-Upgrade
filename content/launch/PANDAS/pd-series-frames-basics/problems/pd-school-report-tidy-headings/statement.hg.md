Har class teacher apni headings ke saath report table bhejta hai. Office unhe do steps mein ek jaisa banata hai:

1. Pairs `old new` ki list se columns **rename** karo. Saare pairs ek hi pal mein lagte hain, isliye do columns naam adla badli bhi kar sakte hain. Jis pair ka `old` column table mein nahi hai wo kuch nahi karta.
2. Uske baad har wo column **drop** karo jiska naam drop list mein hai. Drop list mein **naye** naam hote hain. Jo naam table mein nahi hai use ignore karo.

**Function `tidy(df, renames, drops)` likho**, jisme `renames` purane naam se naye naam ki dictionary hai aur `drops` naamon ki list hai. Wo saaf table lautata hai. Bache hue columns aur rows ka order wahi rehta hai.
