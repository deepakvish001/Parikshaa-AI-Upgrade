## Samasya

**Gino ki saare leaks ke kitne puffs ek minute tak ek cave me pahunche.**

```text
Input    Output
4 6      0
1 1 2    5
2 1 3    18
1 1 4
3 4 2
1 4 3
2 6 4
3 8 2
3 20 2
```

Minute 8 par cave 4 ka leak seal ho chuka hai, par minute 6 ka uska puff abhi cave 2 ke raaste me hai. Sirf puffs 2 se 5 tak wahan hain.

## Samasya samjho

- Puffs ki ginti time ke saath badhti hai, chahe naya kuch na khule.
- Ek hi minute ki lines ho sakti hain; aise leak ne abhi kuch nahi bheja.
- Ek cave kai baar leak kar sakti hai.

> **Note:** Sawaal time ke order me aate hain, par unka jawab kisi bhi order me nikaal sakte ho.

## Hal tak pahuncho

### Example 1: ek leak, baad me seal

Leak 10 par khulta hai aur 14 par seal hota hai; ek cave 6 minutes door hai. Minute 18 par khula leak 18 - 10 - 6 = 2 puffs deta, aur 14 ke baad ka hissa max(0, 18 - 14 - 6) = 0 deta hai. To 2 pahunchte hain. Minute 30 par 14 - 10 = 4.

**Kyun ye example?** Isse dikhta hai ki seal karna waisa hi hai jaise ek doosra leak ghatana.

### Brute force

Poochhi gayi cave se har leak tak chalo. 50000 lines aur lambi mine me ye billions of steps hain.

### Optimal

Kind 1 ya 2 ki har line sign wala ek source hai, value `max(0, t - a - d)`. Aisa centre `c` lo jo mine ko zyada se zyada aadhe size ke hisson me kaate. `c` ke raaste distance `far(source) + far(v)` hai. To value 0 se upar tabhi hai jab `a + far(source) < t - far(v)`. Sources ko left side se sort karo; binary search aur signs aur minutes ke prefix sums se sum milta hai. `c` ke ek hi side wale pairs `c` se nahi guzarte, to har side ke liye akele wahi count nikaalkar ghatao. Phir sides ke andar aage badho. Baad me aane wali line ka `a ≥ t` hota hai aur wo 0 deti hai, to lines ke order ki chinta nahi.

## Code likho

Input padho, `puffsArrived` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gas-puffs-that-reached-a-cave-run]]

Time complexity 1.5 hai aur extra space O(n + q) hai.

Aam galti: ek hi side wale pairs ghatana bhool jaana. Centre se unka raasta ek detour hai.

**Agar koi event sirf kuch band karta hai, to use minus sign wale doosre event ki tarah likhkar dekho.**
