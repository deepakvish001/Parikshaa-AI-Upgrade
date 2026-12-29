**Batao blue khambon ke kitne alag `k` possible hain, aur kaunsa possible `k`, `h` ke sabse paas hai.** `n` crossings aur `m` sadkein hain; har crossing ka khamba blue ya white. Har sadak do alag crossings jodti hai, ek rule ke saath:

- rule `0`: dono siron ka rang **same**;
- rule `1`: rang **alag**.

Painting allowed hai jab har rule sahi ho. `k` **possible** hai agar kisi allowed painting me theek `k` blue hon. Barabar paas hon to chhota lo. Koi painting allowed na ho to jawab `-1`.

Do crossings ke beech kai sadkein ho sakti hain, aur rules takra sakte hain.

`bluePoles(n, roads, h)` likho (Python aur C me: `blue_poles`) jo dono numbers lautaye; painting na ho to pehla `0`.
