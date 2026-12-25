Ek gaon ka radio station signature tunes banata hai. Tune `n` sur ka ek **loop** hai, aur har sur `k` pitches `0, 1, ..., k-1` me se ek hai. Loop gol-gol bajta rehta hai, isliye uska koi asli pehla sur nahi hota.

Sunne wala do loops me farak nahi kar pata agar ek se doosra ban jaaye, ye kaam kitni bhi baar karke:

- loop ko **ghumana**, taaki wo kisi aur sur se shuru ho;
- har sur ko barabar pitches **upar uthana**, jahan pitch `k-1` ko 1 uthane par pitch `0` ban jaata hai.

Suron ka kram kabhi ulta nahi kiya jaata.

**Alag sunai dene wale loops kitne hain, ye modulo `1000000007` batao.**

Function `countLoops(n, k)` likho (Python aur C me: `count_loops`) jo ye ginti lautaye.
