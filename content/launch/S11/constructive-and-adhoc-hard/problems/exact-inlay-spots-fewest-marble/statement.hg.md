Ek architect ka floor `n × m` square jagahon ka grid hai. Har jagah par wo ya to marble tile lagati hai ya plain tile.

Uske paas ek brass inlay hai jo `a` jagah unchi aur `b` jagah chaudi hai. Use ghumaya nahi ja sakta. **Inlay ki jagah** `a` rows aur `b` columns ka koi bhi aisa block hai jisme **har tile marble** ho. Do jagahein overlap kar sakti hain, aur har ek alag gini jati hai.

Client ko floor par inlay ki **theek `k`** jagahein chahiye. Marble mehenga hai.

**Theek `k` jagahon wala aisa floor print karo jisme marble tiles kam se kam hon, ya batao ki `k` jagahein mumkin nahi.** Sabse kam marble wala koi bhi floor chalega.

Function `layMarble(n, m, a, b, k)` likho (Python aur C me: `lay_marble`) jo floor ki `n` rows lautaye, marble ke liye `#` aur plain ke liye `.`, ya mumkin na ho to empty list (C me: `NULL`).
