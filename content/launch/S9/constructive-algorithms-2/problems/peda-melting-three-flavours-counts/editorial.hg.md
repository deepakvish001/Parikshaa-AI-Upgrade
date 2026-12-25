## Samasya

**Sabse kam melts me chahi ginti banao aur melts print karo.**

```text
Input   Output
5 4 0   5
0 2 7   CPCCC
```

5, 4, 0 se 0, 2, 7 tak kesar 5 ghatta hai, to kam se kam 5 melts chahiye, aur 5 se ho jaata hai.

## Samasya samjho

- Melt do alag flavour leta hai aur teesre ke do deta hai.
- Total kabhi nahi badalta.
- Letter us flavour ka naam hai jo banta hai.

> **Note:** Melt ke baad har ginti −1 ya +2 se badalti hai, jo modulo 3 barabar hain, to saare `start − end` farq milne chahiye.

## Hal tak pahuncho

### Example 1: ek band aur ek khula target

3, 2, 0 se 0, 1, 4: farq 3, 1, −4 hain, jo modulo 3 me 0, 1, 2 hain, to namumkin. 0, 2, 3 tak farq 3, 0, −3: m = 3 aur kram C, P, C chalta hai.

**Kyun ye example?** Invariant ek target ko rokta hai aur paas wale ko maanta hai.

### Brute force

Ginti ke saare triples dhoondho. Limit par wo lagbhag 10^10 hain.

### Optimal

m melts me t baar bana flavour start − m + 3t par khatam hota hai. To jis flavour ka surplus start − end hai, use m kam se kam utna chahiye, aur m = sabse bada surplus mil jaata hai: tab t = (m − surplus)/3 aur wo flavour kabhi nahi banta. Wo sirf ghatta hai, to aakhri melt tak maujood rehta hai. Baaki do me se jo bacha ho aur jiske input hon, use banao; kabhi atkoge nahi. Ek hi apvaad: ek hi flavour wali shuruaat me koi melt nahi ho sakta.

## Code likho

Input padho, `meltPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:peda-melting-three-flavours-co-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: ek-hi-flavour wali shuruaat bhoolna, ya negative remainder ko seedha compare karna.

**Pehle gino ki har move kitni baar hogi, phir kram socho.**
