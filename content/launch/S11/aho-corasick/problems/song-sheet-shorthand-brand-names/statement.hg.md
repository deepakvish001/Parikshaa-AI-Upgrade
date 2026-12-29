Ek sheet par `s` numbered parts hain. Har part ya to ek lowercase letter hai, ya do **pehle wale** parts ek ke baad ek (dono same part bhi ho sakte hain). Gaana aakhri part hai, number `s`.

Tumhe `m` words ki list milti hai. **Gino ki list ke words gaane me kul kitni baar aate hain.** Occurrences overlap ho sakte hain, wo do parts ke jod ke aar-paar bhi ho sakte hain, aur list me do baar likha word do baar gina jaata hai. Gaana itna lamba ho sakta hai ki likha na ja sake, isliye count modulo `1000000007` print karo.

Function `countInSong(a, b, words)` likho (Python aur C me: `count_in_song`). Part `i` ke liye: agar `a[i]` 0 hai, to part wo letter hai jiska number `b[i]` hai (`a` ke liye 0); warna wo part `a[i]` ke baad part `b[i]` hai.
