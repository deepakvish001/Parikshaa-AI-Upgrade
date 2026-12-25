## Samasya

**`k` se chhote har random number ko stand-in wale niyam se ek free player me badlo.**

```text
Input     Output
6 2 4     0 4 2 4
5 3
0 3 2 3
```

`k` 4 hai. Aaram number 3, 4 se chhota hai, aur free number 4 uska stand-in hai. To draw `3` par player 4 aata hai.

## Samasya samjho

- `k = n - m` free players ki ginti hai.
- Aaram wale numbers kisi bhi kram me aate hain.
- `n` ek billion ho sakta hai, par `m` aur `q` zyada se zyada 50000.

> **Note:** Neeche ke aaram numbers aur upar ke free numbers hamesha barabar hote hain, kyunki dono `k` ke neeche ke khaali gaddhe ginte hain.

## Hal tak pahuncho

### Example 1: do gaddhe, do stand-in

8 players lo jinme 1, 2 aur 6 aaram par hain, to `k` 5 hai. Neeche wale aaram numbers 1 aur 2 hain. 5 se upar free numbers 5 aur 7 hain. To 1 ban jaata hai 5 aur 2 ban jaata hai 7. Draw `2` par player 7 aata hai.

**Kyun ye example?** Number 6 `k` ke upar aaram par hai, to stand-in dhoondhte waqt use kood kar jaana padta hai.

### Brute force

Saare `k` numbers ki list banao aur aaram walon ko theek karo. `n` ek billion ke paas ho to gigabytes memory lagti hai.

### Optimal

`k` se chhota random number pehle se ek free player ko dikhata hai, jab tak wo number aaram par na ho. To sirf un thode numbers ko madad chahiye. Aaram numbers sort karo. `k` se ek pointer upar chalao, aaram wale numbers chhodte hue, aur har neeche wale aaram number ko pointer wali value do. Pairs map me rakho. Phir draw ek lookup hai, default `r` hi hai.

## Code likho

Input padho, `pickFree` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-random-pick-outside-bl-run]]

Time complexity O(m log m + q) hai aur extra space O(m) hai.

Aam galti: `k` ke upar `while` ki jagah `if` se sirf ek aaram number chhodna.

**Achhi values store mat karo; sirf wo thodi store karo jinhe hilna hai.**
