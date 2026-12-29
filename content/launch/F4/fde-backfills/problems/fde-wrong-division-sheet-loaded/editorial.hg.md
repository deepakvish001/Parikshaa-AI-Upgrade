## Samasya

**Batao ki kaunsi rows badalni hain taaki table bure batches ko bhool jaaye aur kuch aur na bhoole.**

```text
Input
1
{"log": [{"batch": "B-30", "meter": "KN-1", "day": "2025-01-28", "old": null, "new": 40}, {"batch": "B-31", "meter": "KN-1", "day": "2025-01-28", "old": 40, "new": 900}, {"batch": "B-31", "meter": "KN-7", "day": "2025-01-28", "old": null, "new": 655}, {"batch": "B-32", "meter": "KN-2", "day": "2025-01-28", "old": 71, "new": 74}], "bad": ["B-31"]}

Output
{"leave": [], "put": [["KN-1", "2025-01-28", 40]], "remove": [["KN-7", "2025-01-28"]]}
```

Sample 1 mein KN-1 wapas 40 par jaata hai, jo bure load se pehle ki reading thi. KN-7 ki row sirf us load ki wajah se hai, isliye wo hatti hai.

## Samasya samjho

- `old` ek write se pehle ki reading hai, poore batch se pehle ki nahi.
- `None` matlab row hai hi nahi; `0` naye meter ki asli reading hai.
- Jin rows ko sirf achhe batches ne likha unka zikr hi nahi hota.

> **Note:** Undo ko bhi ek naye batch ki tarah likhna chahiye, taaki use dekha aur undo kiya jaa sake.

## Hal tak pahuncho

### Example 1: chaar writes wala ek meter

KN-9 10 par hai. B-31 50 likhta hai, `hand` 12 likhta hai, B-31 51 aur phir 52 likhta hai. B-31 bura hai to achha write sirf 12 hai. Row abhi 52 dikhati hai, isliye jawab hai 12 put karna. Log se pehle wala 10 ab maayne nahi rakhta.

**Kyun ye example?** Sahi jawab ke paas teen galat ummeedwaar khade hain: 10, 50 aur 51.

### Brute force

Log se pehle ki table nikalo, saare writes ek baar chalao, phir bure batches ke bina chalao, aur dono ko milao. Yahi paribhasha hai, par dono tables poori banti hain, un rows ke liye bhi jinhe bure batch ne chhua nahi.

### Optimal

Log ko meter aur din ke hisaab se group karo, kram mein. Jis group mein bura write hai uske liye aakhri achhe write ka `new` lo, ya achha na ho to pehli entry ka `old`. Use aakhri entry ke `new` se milao aur list chuno.

## Code likho

Input padho, `undo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Bure writes par ek ek karke `old` wapas rakhna. Jab do write ek hi row par hon, to aakhri `old` bure load ki apni hi value hoti hai.

**Ulte kadam mat chalo; poocho ki sirf achhe writes kya chhodte.**
