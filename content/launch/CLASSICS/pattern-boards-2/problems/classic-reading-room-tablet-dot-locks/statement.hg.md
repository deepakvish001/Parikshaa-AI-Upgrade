Ek library ke reading room ka tablet 3 by 3 dots ke pattern se lock hota hai. Dots ke number aise hain:

```
1 2 3
4 5 6
7 8 9
```

Pattern **alag alag** dots ka ek sequence hai, jinhe seedhi lines jodti hain. Line kinhi bhi do dots ko jod sakti hai, bas ek rule hai: agar line kisi teesre dot ke theek beech se guzarti hai, to wo dot **pattern me pehle se hona chahiye**. Isliye shuru me `1 → 3` allowed nahi, kyunki wo `2` ke upar se jaata hai, par `2 → 1 → 3` allowed hai. `1 → 6` jaisi line kisi dot ke upar se nahi jaati.

Pattern ki length uske dots ki ginti hai. Do pattern alag hain agar unke sequence alag hain.

**Har sawaal `m n` ke liye wo patterns gino jinki length `m` se `n` tak hai, dono shaamil.** Function `countPatterns(m, n)` likho (Python aur C me: `count_patterns`). Ye har sawaal ke liye ek baar call hota hai.
