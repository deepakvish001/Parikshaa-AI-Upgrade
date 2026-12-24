## Samasya

**Ek peedhi ke alag parents wale do logon ki umar ka sabse chhota fark batao.**

```text
Input                Output
7                    2
60 30 34 8 9 15 11
1 1 2 2 3 3
```

Peedhi 2 me ek ghar ki umar 8, 9 aur doosre ki 15, 11 hai. Sabse kareeb mixed pair 9 aur 11 hai.

## Samasya samjho

- Peedhi family tree ki depth hai.
- Siblings kabhi pair nahi bante.
- Koi allowed pair na ho to jawab `-1` hai.

> **Note:** Kisi peedhi ka sabse chhota fark siblings ka ho sakta hai, jo nahi gina jaata.

## Hal tak pahuncho

### Example 1: do gharon ki mili juli umar

Ek ghar me umar 10, 12 aur doosre me 13, 30 lo, sab ek peedhi me. Sorted 10, 12, 13, 30 hai. Pair 10, 12 ek ghar ka hai. Pair 12, 13 mixed hai aur fark 1 deta hai.

**Kyun ye example?** Sabse kareeb pair allowed nahi, isliye har padosi pair ke ghar check karne padte hain.

### Brute force

Har do logon ko compare karo. 100000 logon par lagbhag 5 billion pairs hain.

### Optimal

Logon ko peedhi aur phir umar se sort karo. Maan lo do allowed log padosi nahi hain. Ek se doosre tak jaate hue kisi padosi pair par parent badalta hai, aur wo pair utna hi ya zyada paas hai. To padosi check karna kaafi hai.

## Code likho

Input padho, `closestAges` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:village-row-nearest-ages-other-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: parents check kiye bina sabse chhota padosi fark le lena.

**Pair par shart ho tab bhi sorted order ke padosi kaafi ho sakte hain.**
