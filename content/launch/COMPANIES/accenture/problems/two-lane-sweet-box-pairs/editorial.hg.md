## Samasya

**Alag galiyon ke orders ke wo pairs gino jinka total `k` ka multiple ho.**

```text
Input   Output
6 5     2
3 1
2 2
7 1
8 2
5 1
10 1
```

5 wale dibbon me remainders 3, 2, 2, 3, 0 aur 0 hain. 3 ka pair 2 se banta hai, aur 0 ka 0 se. Inme se sirf do pairs do alag galiyon ke hain.

## Samasya samjho

- Har quantity ka sirf remainder matter karta hai.
- Ek hi gali ke do orders kabhi nahi ginte, chahe jod perfect ho.
- Pairs karib 2.4 billion ho sakte hain, to answer 64 bit ka chahiye.

> **Note:** Remainder 0 ko doosra 0 chahiye, `k` nahi. `(k - r) % k` likhne se ye apne aap sambhal jaata hai.

## Hal tak pahuncho

### Example 1: ek gali ke do orders

`k` = 4 lo, orders 1 (gali 1), 3 (gali 1) aur 7 (gali 2). Order 7 ka remainder 3 hai aur use remainder 1 chahiye: aisa ek order hai, doosri gali ka, to 1 pair. 1 aur 3 wala pair nahi ginte.

**Kyun ye example?** Isme ek sahi jod gali ke niyam se kat jaata hai aur ek chal jaata hai.

### Brute force

Har pair par dono niyam check karo. Ye simple aur sahi hai, par 70000 orders par karib 2.4 billion checks.

### Optimal

Orders par chalo aur dekhe hue orders ki do ginti rakho: remainder se, aur gali ke saath remainder se. Naye order ko remainder `want` chahiye. Us remainder wale saare pehle ke orders candidate hain, aur apni gali wale hatane hain. To pehli ginti minus doosri jodo, phir order ko dono me daalo. Har pair ek hi baar ginta hai, jab uska doosra order aata hai.

## Code likho

Input padho, `countPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-lane-sweet-box-pairs-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: seedha simple version solve karke gali bhool jaana, ya answer ko `int` me rakhna.

**Saare partners gino, phir mana wale ghatao.**
