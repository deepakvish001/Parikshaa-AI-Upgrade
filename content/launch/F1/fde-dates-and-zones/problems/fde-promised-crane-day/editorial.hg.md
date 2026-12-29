## Samasya

**Order ke itne working days baad ki date nikalo.**

```text
Input
1
{"site": "Pune", "weekend": ["Sun"], "holidays": [{"on": "2026-11-10", "site": "Pune"}], "cutoff": "15:00", "orders": [{"id": "O-1", "at": "2026-11-02 14:20", "days": 3}, {"id": "O-2", "at": "2026-11-02 15:01", "days": 3}, {"id": "O-3", "at": "2026-11-07 09:00", "days": 1}]}

Output
["2026-11-05", "2026-11-06", "2026-11-09"]
```

15:00 ke ek minute baad hone se doosra order Tuesday par chala jaata hai, aur teesra order Sunday chhod deta hai.

## Samasya samjho

- Day 0 hamesha working day hota hai, order kisi bhi time aaya ho.
- Raaste ka har chhutti ka din chhoda jaata hai, sirf aakhri nahi.
- Ek list teen deshon ke liye hai, isliye uska `site` padhna zaroori hai.

> **Note:** Holiday lists saal ke beech badalti hain. Unhe data ki tarah rakho jise office badal sake, code mein kabhi nahi.

## Hal tak pahuncho

### Example 1: furniture ki dukaan jo Tuesday ko band rehti hai

Thursday 10:00, 5 working days, cutoff 15:00. Day 0 Thursday hai. Friday, Saturday, Sunday aur Monday 1 se 4 hain, Tuesday chhoot jaata hai, aur Wednesday paanchva hai.

**Kyun ye example?** Chhutti ka din beech mein hai, jahan seedhe din jodne se wo chhoot jaata.

### Brute force

Har order ke liye aage ke working days likho aur sahi entry chuno. Har ek din ke liye poori holiday list dekhna ise bekaar mein slow banata hai.

### Optimal

Is site ki holidays set mein jama karo. Ek helper bataata hai ki date working day hai ya nahi. Usse day 0 nikalo, phir `days` kadam chalo, har kadam agle working day tak.

## Code likho

Input padho, `promised_days` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h + n · d) per case, for h holidays and d days walked for an order hai aur extra space O(h) hai.

Aam galti: Sunday shaam ke order ko late ginna. Agla working day waise bhi Monday hai, aur chhutti ke din ke time ka koi matlab nahi.

**Har din se ek hi sawaal poocho, "yahan working day hai?", aur chalte jao.**
