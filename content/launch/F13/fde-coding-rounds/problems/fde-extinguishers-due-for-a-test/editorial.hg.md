## Samasya

**Kuch failures ke bawajood saare pages padho, aur har pump ke late extinguishers gino, ya saaf batao ki list poori nahi hai.**

```text
Input
1
{"day": "2026-05-01", "pages": {"first": [{"status": 200, "items": [{"id": "E-1", "site": "Airport", "version": 3, "test_by": "2026-04-30"}, {"id": "E-2", "site": "Airport", "version": 1, "test_by": "2026-05-01"}], "next": "m7"}], "m7": [{"status": 503}, {"status": 429, "retry_after": 20}, {"status": 200, "items": [{"id": "E-3", "site": "Old Port", "version": 5, "test_by": null}, {"id": "E-1", "site": "Airport", "version": 3, "test_by": "2026-04-30"}], "next": null}]}}

Output
{"answer": {"due": {"Airport": 1, "Old Port": 1}, "state": "done"}, "calls": 4, "waits": [1, 20]}
```

Sample 1 mein doosra page teesri try par aata hai, 1 aur 20 second ke waits ke baad. Dono sites par ek ek extinguisher baaki hai.

## Samasya samjho

- Tries ek page ki hoti hain. Achhe page ke baad wo zero se shuru hoti hain.
- Sabse bada version sab kuch tay karta hai: site, date aur scrapped hai ya nahi.
- `test_by` agar `day` ke barabar hai to abhi time par hai.

> **Note:** Interview mein bolkar batao ki table kyun nahi lautaayi. "Kam number safe dikhta hai", ye baat ek aur feature se zyada keemti hai.

## Hal tak pahuncho

### Example 1: ek page jo fail hota hai, nayi shuruaat, aur ek item jo chala gaya

Pehle page par `E-1` hai. Agla mark 410 deta hai. `E-1` bhoolo, pehla page phir maango: ab usme `E-2` hai aur wahi aakhri page hai. Table mein sirf `E-2` hai. `E-1` rakhte to aisi cheez batate jo firm le ja chuki hai.

**Kyun ye example?** Isse dikhta hai ki "dobara shuru" mein kya saaf hona chahiye, aur kya nahi: shuruaat ki ginti.

### Brute force

Saare pages ki saari rows ek list mein daalo aur har id ki sabse nayi row usme dhoondo. 2000 rows mein ye 4 million baar dekhna hai, jabki dict har row ko ek baar dekhta hai.

### Optimal

Ek loop mein mark, is page ki tries aur ye ki nayi shuruaat ho chuki hai ya nahi. Achha page sabse naye items ka dict update karta hai aur tries zero karta hai. Jab `next` `None` ho, loop se niklo aur gino. Baaki har raasta `stopped` lautata hai.

## Code likho

Input padho, `due_by_site` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(i) for i items read, and one step for each call hai aur extra space O(i) hai.

Aam galti: Padhte padhte filter karna. Scrapped item ko turant chhod dene se uske purane version ke liye raasta khul jaata hai.

**Pehle sab padho, phir faisla karo; aur agar sab nahi padh paaye, to bas yahi batao.**
