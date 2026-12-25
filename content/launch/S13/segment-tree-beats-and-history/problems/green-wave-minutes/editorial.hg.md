## Samasya

**Signals ki ranges ke liye ab tak ke saare minutes par green groups ki ginti jodo.**

```text
Input       Output
5 5         8
GGRGY       14
2 4 1 5     10
1 4 2 3 1
2 7 1 5
1 7 3 5 2
2 10 3 5
```

Pehle do phases me poori road par 2 waves hain. Isse 4 minute baad 8 aur 7 minute baad 14 milta hai. Signals 3 se 5 me hamesha 1 wave hai, to 10 minute se 10 milta hai.

## Samasya samjho

- Jawab waves ki ginti guna minutes hai, saare phases par joda hua.
- Sawaal road ko kaat deta hai: uska pehla signal jab bhi green ho, wahin se wave shuru hoti hai.

> **Note:** Har event bahut lights badalta hai, par padosiyon ke kam hi pairs ka rishta badalta hai.

## Hal tak pahuncho

### Example 1: green group ke andar ek turn

GGG lo aur minute 2 par signal 2 ko ek step ghumao. Lights GYG hain, to 1 wave se 2 ban gayi. Signal 2 ab signal 1 se alag hai, aur signal 3 signal 2 se alag hai. Sirf ye do borders badle. Minute 5 tak jod 2 + 6 = 8 hai.

**Kyun ye example?** Isse dikhta hai ki turn starts ko sirf apne siron par chhoota hai.

### Brute force

Ek ek signal ghumao aur gino. Ye karib 200000 · 20000 = 4 billion steps hain.

### Optimal

`i` ko start bolo agar uska colour `i - 1` ke colour se alag hai. Wave ek green start hai. `l..r` ghumane par andar ka har start wahi rehta hai aur uska colour ghoomta hai. Sirf `l` aur `r + 1` par point change chahiye. Har block me har colour ke starts rakho. Time par jod ko `green · t - debt` likho. Start `t` par green bane to uska debt `t` badhta hai. Green rehna band kare to debt `t` ghatta hai. Tag me turn aur har purane colour ka ek debt hai, isliye naye hisse ko us turn se shift karna hota hai jo pehle se wait kar raha hai. Sawaal ke pehle signal ke liye uska apna green time lo.

## Code likho

Input padho, `greenWaves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:green-wave-minutes-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: naye tag ko bina shift ke waiting tag me jod dena. Tab teeno debts galat colours ke ho jaate hain.

**Agar update sirf states ke naam badalta hai, to har purane naam ke liye ek history number rakho.**
