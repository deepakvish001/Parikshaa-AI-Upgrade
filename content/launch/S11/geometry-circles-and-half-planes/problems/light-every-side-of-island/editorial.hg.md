## Samasya

**Kam se kam boats batao jo milkar convex island ki har side roshan karein.**

```text
Input   Output
4 3     2
0 0
4 0
4 4
0 4
6 -2
6 6
-2 6
```

Square ki chaar sides hain. Har corner wali boat do padosi sides roshan karti hai, aur do aamne-saamne wali chaaron de deti hain.

## Samasya samjho

- Side tabhi roshan hoti hai jab boat uski line ke strictly bahar ho, isliye saare test exact integer cross product hain.
- Ek boat ki roshan sides, sides ke circle par ek lagataar tukda banati hain.
- `-1` ka matlab hai ki koi side kisi tukde me nahi hai.

> **Note:** Har boat ko har side se test karna 400 million tests hai. Har tukde ke dono siray jaldi chahiye.

## Hal tak pahuncho

### Example 1: aath sides ke circle par paanch tukde

Sides ko 0 se 7 number do. Tukde lo 0-1, 2-3, 3-5, 6-7 aur 7-2. Side 0 se greedy 0-1, phir 2-3, phir 3-5, phir 6-7 leti hai: chaar boats. Side 3 se greedy 3-5, phir 6-7, phir 7-2 leti hai: teen boats.

**Kyun ye example?** Isse dikhta hai ki circle par greedy ka start matter karta hai.

### Brute force

Har boat ke liye har side test karo, phir boats ke sets try karo. In limits par ye bahut slow hai.

### Optimal

Ek roshan side dhoondo: corner 0 se island ko triangles me baanto aur boat wala wedge search karo. Ek andheri side dhoondo: boat se andar ke ek point ke through ray chalao aur jis side se wo bahar nikle wo lo. Andheri aur roshan side ke beech jawab ek hi baar badalta hai, to do binary search tukde ke siray de deti hain. Ab `reach[i]` wo sabse door jagah hai jahan `i` par ya usse pehle shuru hone wala tukda doubled circle par pahunchta hai. Har start se binary lifting se jump karo jab tak poora chakkar dhak na jaaye.

## Code likho

Input padho, `fewestLamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:light-every-side-of-island-run]]

Time complexity O((n + m) log n) hai aur extra space O(n log n) hai.

Aam galti: greedy sirf side 0 se chalana, ya side ki line par khadi boat ko gin lena.

**Bahar se dekha gaya convex shape ek hi lagataar arc dikhata hai.**
