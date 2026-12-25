## Samasya

**Readings par alarm ko follow karo aur batao ki wo kitni baar baja aur zyada se zyada kitni der.**

```text
Input                            Output
7 1000 980                       2 3
975 1002 990 1010 978 1005 985
```

Wo 1002, 990 aur 1010 par bajta hai, phir 1005 aur 985 par, to do episodes hain aur lamba wala 3 readings ka hai.

## Samasya samjho

- Alarm ko yaad rehta hai: limits ke beech wo purani state rakhta hai.
- `high` ke barabar reading use on karti hai, aur `low` ke barabar off.
- Aakhri reading par episode khula reh sakta hai.

> **Note:** Ek hi reading baj bhi sakti hai aur nahi bhi, ye pehle kya hua us par tika hai.

## Hal tak pahuncho

### Example 1: dheere girna

`high = 50` aur `low = 40` ke saath 45, 52, 46, 40, 45 lo. Pehla 45 chup hai. 52 alarm on karta hai, 46 use on rakhta hai, 40 off karta hai, aur aakhri 45 chup hai. 2 readings ka ek episode.

**Kyun ye example?** 45 do baar aata hai aur dono baar chup hai, jabki 46 bajta hai.

### Brute force

Har reading ke liye peeche aakhri limit wali reading dhoondho. Ye quadratic hai.

### Optimal

Ek flag `on` aur current run length rakho. Har reading par pehle limit pahunchne par flag badlo, phir flag on ho to reading gino, warna run reset karo. Har baar flag off se on ho to ek naya episode.

## Code likho

Input padho, `watchAlarm` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fever-alarm-with-two-limits-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sabse lamba run sirf alarm off hone par update karna.

**Do limits wala sawaal ek chhoti state machine hai: pehle nayi state tay karo, phir gino.**
