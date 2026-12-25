## Samasya

**Bits ki poori range ko jaldi on, off aur flip kaise karein?**

```text
Input   Output
8 4     1
S 1 5   2
T 3 6
? 6
C 0 1
```

Bulbs 1 se 5 on hote hain. 3 se 6 ka flip 3, 4, 5 ko off aur 6 ko on karta hai. Phir bulbs 0 aur 1 clear hote hain, to sirf 2 aur 6 on rehte hain aur aakhri line 2 hai.

## Samasya samjho

- Range ek hi word ke andar ho sakti hai, to pehla aur aakhri word ek hi ho sakta hai.
- Range ke bahar ke bits bilkul nahi badalne chahiye.

> **Note:** 32-bit value ko 32 se shift karna undefined hai, isliye mask sirf 0 se 31 tak ke shift se banao.

## Hal tak pahuncho

### Example 1: do words par faili range

Range 28 se 35 lo. Word 0 mein bulbs 28 se 31 hain: saare ones ko 28 se left shift karo. Word 1 mein bulbs 32 se 35 hain, yaani uske bits 0 se 3: saare ones ko 31 minus 3, yaani 28 se right shift karo. Ab har word par ek OR, AND-NOT ya XOR, to aath bulbs do steps mein badalte hain.

**Kyun ye example?** sirf do adhoore words mein mask saare ones nahi hota.

### Brute force

`l` se `r` tak loop chalao aur har baar ek bit badlo. Ye sahi hai, par 64000 bulbs par 60000 commands ka matlab lagbhag chaar arab steps.

### Optimal

Pehla word `l / 32` aur aakhri word `r / 32` nikalo. Unke beech har word ke liye saare ones wale mask se shuru karo. Pehle word mein neeche ke bits kaato, aakhri word mein upar ke, aur dono ek hi word hon to dono kaat lagao. Phir command us word par lagao. Ab ek command ke zyada se zyada lagbhag 2000 steps hain.

## Code likho

Input padho, `apply` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n / 32) hai aur extra space O(n / 32) hai.

Aam galti: aakhri mask ko `(1u << (r % 32)) - 1` likhna, jisse bulb `r` khud chhoot jaata hai.

**Ek mask ek instruction se battees ka kaam karwa deta hai.**
