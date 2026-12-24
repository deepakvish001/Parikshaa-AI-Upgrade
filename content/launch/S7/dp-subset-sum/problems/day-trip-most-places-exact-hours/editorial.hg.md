## Samasya

**Theek `t` minute ko zyada se zyada alag jagahon se bharo.**

```text
Input     Output
4 10      3
5 2 3 8
```

`t = 10` aur 5, 2, 3 aur 8 minute ki jagahon me fills 5+2+3 aur 2+8 hain. Pehle me zyada jagahein hain, to jawab 3 hai.

## Samasya samjho

- Ek jagah zyada se zyada ek baar.
- Total time theek `t` hona chahiye, kam nahi.
- Theek fill karne walon me sirf jagahon ki ginti matter karti hai.

> **Note:** Na banne wala total aur 0 jagahon se bana total alag hain, isliye uske liye -1 rakho.

## Hal tak pahuncho

### Example 1: aisa case jahan chhoti jagahein pehle lena fail hota hai

`t = 9` aur 2, 3, 4, 5 minute ki jagahein lo. Fills 4+5 aur 2+3+4 hain. Table pehli do jagahon se totals 2, 3 aur 5 seekhti hai, phir 4, 6, 7 aur 9, aur total 9 par 2+3+4 se 3 jagahein rehti hain.

**Kyun ye example?** Isse dikhta hai ki ek hi total ke liye badi ginti rakhni hai.

### Brute force

Jagahon ka har set check karo. 100 jagahon par 2^100 sets hote hain.

### Optimal

`best[s]` ko theek `s` minute bharne wali sabse zyada jagahein maano. `best[0] = 0` aur baaki sab -1 rakho. `x` minute ki jagah ke liye, agar `s - x` ban sakta hai, to `s` `best[s - x] + 1` jagahon se banta hai. Badi value rakho. `s` ko `t` se `x` tak neeche chalao, taaki ek jagah do baar na lage.

## Code likho

Input padho, `mostPlaces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:day-trip-most-places-exact-hou-run]]

Time complexity O(n · t) hai aur extra space O(t) hai.

Aam galti: -1 ko ginti samajh kar usme 1 jodna, jisse namumkin total mumkin dikhta hai.

**Subset table haan ya na ke alawa best ginti bhi rakh sakti hai.**
