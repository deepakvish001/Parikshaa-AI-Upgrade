## Samasya

**Bills ko April se shuru hone wale saal ke quarters mein gino aur jodo.**

```text
Input
1
{"bills": [{"no": "PN-0410", "date": "2025-04-01", "paise": 900000}, {"no": "PN-0455", "date": "2025-06-30", "paise": 100000}, {"no": "DX-0091", "date": "2026-01-05", "paise": 750000}]}

Output
[{"bills": 2, "paise": 1000000, "quarter": "Q1", "year": "2025-26"}, {"bills": 1, "paise": 750000, "quarter": "Q4", "year": "2025-26"}]
```

January ka bill 2025-26 ke Q4 mein jaata hai, usi financial year mein jisme April ke bills hain.

## Samasya samjho

- Calendar year ke pehle teen mahine pichhle financial year ke hote hain.
- Sirf bill wale quarter dikhte hain, chahe unka jod zero ho.
- Kram saal aur quarter se aata hai, list se nahi.

> **Note:** Har customer se poocho ki unka saal kab shuru hota hai. Dubai ki company aksar January rakhti hai, aur Singapore ki koi bhi mahina chun sakti hai.

## Hal tak pahuncho

### Example 1: chai ki dukaan jo April wala saal rakhti hai

20 February 2027 ka bill: mahina 4 se kam hai, isliye pehla saal 2026. April se ab tak 10 mahine, aur 10 // 3 hai 3, yaani chautha quarter. Label 2026-27.

**Kyun ye example?** Isme dono kadam dikhte hain: saal ek peeche jaata hai, aur quarter April se gina jaata hai.

### Brute force

Sabse purane se sabse naye bill tak har quarter par jao aur har baar saare bills dekho. 110 saal mein ye list par 440 chakkar hain, sirf kuch sau bills ke liye.

### Optimal

Date se hi (pehla saal, quarter number) ka joda nikalo. Us jode ke neeche dict mein ginti aur paise jodo. Jode sort karne se quarter time ke kram mein aa jaate hain, aur label sabse ant mein banta hai.

## Code likho

Input padho, `quarter_bills` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: January se March ke liye saal kam na karna. December tak totals sahi dikhte hain aur January ke pehle din se galat ho jaate hain.

**Pehle date ko customer ke saal mein le jao, uske baad hi group karo.**
