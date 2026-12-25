## Samasya

**Ek sabse bade aur ek sabse chhote ko chhod kar saare scores jodo.**

```text
Input        Output
5            23
8 10 5 7 8
```

Paanch scores ka total 38 hai. Sabse bada 10 aur sabse chhota 5 hai, to 38 - 10 - 5 = 23.

## Samasya samjho

- Har judge ek score deta hai.
- Theek do scores chhodte hain.
- Barabar scores bhi alag-alag scores hain.

> **Note:** Ek value ko ek baar ghatane se uski ek copy hatti hai, niyam bhi yahi maangta hai.

## Hal tak pahuncho

### Example 1: chaar judges

Scores 6, 2, 9, 6 lo. Total 23, sabse bada 9 aur sabse chhota 2 hai. Fair score 23 - 9 - 2 = 12 hai, yaani dono 6.

**Kyun ye example?** Sabse bada aur chhota list ke beech me hain, to unki jagah se fark nahi padta.

### Brute force

Baar-baar sabse chhota chun kar scores ko chhote se bade me lagao, phir siron ko chhod kar jodo. Kaam karta hai par O(n²) lagta hai.

### Optimal

Sabse chhota aur bada pehle score se shuru karo. Har score ek baar padho, total me jodo aur dono update karo. Aakhir me dono ghatao.

## Code likho

Input padho, `fairScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:singing-score-drop-best-worst-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sabse chhota 0 se shuru karna, jo 0 hi reh jaata hai aur asli sabse chhota hat-ta nahi.

**Sum se values chhodni hon to unhe ghata do.**
