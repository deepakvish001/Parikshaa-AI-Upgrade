## Samasya

**Har room ke liye batao ki us par corridor ke kitne sire hain.**

```text
Input   Output
5 4     2 3 2 1 0
1 2
2 3
3 1
2 4
```

Room 1 corridors 1-2 aur 3-1 par hai, to 2 mats. Room 2 teen corridors par aur room 3 do par hai. Room 4 ek par, aur room 5 kisi par nahi.

## Samasya samjho

- Corridor `u v` ek mat `u` ko aur ek mat `v` ko deta hai.
- Unhi rooms ke beech do corridors do hi gine jaate hain.
- Har room print hota hai, 0 mats wala bhi.

> **Note:** Graph me kisi node par jitne edge sire hote hain, use uski degree kehte hain.

## Hal tak pahuncho

### Example 1: ek chhoti chain jisme ek corridor do baar hai

3 rooms aur corridors 1-3, 3-2 aur 1-3 lo. Pehle ke baad room 1 aur 3 ke paas 1 mat hai. Doosre ke baad room 3 ke paas 2 aur room 2 ke paas 1. Teesre ke baad room 1 ke paas 2 aur room 3 ke paas 3. Jawab 2 1 3 hai.

**Kyun ye example?** Dobara aaya corridor dikhata hai ki hum corridors ginte hain, padosi rooms nahi.

### Brute force

Har room ke liye saare corridors padho aur gino ki room kitni baar aaya. 70000 rooms aur 70000 corridors par ye karib 5 * 10^9 checks hain.

### Optimal

Ek corridor sirf do counters badalta hai. To saare counters 0 se shuru karo, har corridor ek baar padho, aur uske dono rooms ke counter me 1 jodo. Saare counters ka total hamesha `2 * m` hota hai.

## Code likho

Input padho, `matCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:doormats-for-every-classroom-d-run]]

Time complexity O(n + m) hai aur extra space O(n) hai.

Aam galti: mat sirf pehle room par jodna, jaise corridor ki koi direction ho.

**Undirected edge apne dono siron ki degree me 1 jodta hai.**
