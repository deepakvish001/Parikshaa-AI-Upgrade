## Samasya

**Dobara paste hui rows ko un rows se alag karo jinme wahi patient doosri spelling mein hai.**

```text
Input
1
{"rows": [{"name": "Asha Rao", "phone": "9820012345", "camp": "Satara"}, {"name": "asha rao ", "phone": "98200 12345", "camp": "SATARA"}, {"name": "Asha Rao", "phone": "9820012345", "camp": "Satara"}, {"name": "Imran Shaikh", "phone": "9820012345", "camp": "Satara"}]}

Output
{"cleaned": 1, "kept": [1, 4], "pasted": 1}
```

Row 1 aur 3 ek jaisi likhi hain, row 2 sirf cleaning ke baad wahi hai, aur row 4 mein name alag hai.

## Samasya samjho

- "Jaisa likha hai" mein type bhi aata hai: sheet phone ko number ya text, dono tarah de sakti hai.
- Cleaning sirf milaane ke liye hai. Row khud nahi badalti.
- Jo row hata di gayi, wo bhi dekhi hui row hai.

> **Note:** Charity ko dono numbers batao. Pasted rows ek insaan ki chook hain; cleaned rows dikhati hain ki volunteers ko type karne ka ek hi tareeka chahiye.

## Hal tak pahuncho

### Example 1: teen baar type hui parchi

Row 1 `Lata Rao` hai, row 2 `LATA RAO`, row 3 phir `LATA RAO`, sab mein ek hi phone. Row 1 rakhi jaati hai. Row 2 likhne mein nayi hai, par uska cleaned roop dekha hua hai: cleaned. Row 3 row 2 jaisi likhi hai: pasted.

**Kyun ye example?** Row 2 rakhi nahi gayi thi, phir bhi row 3 ko us se milaana padta hai.

### Brute force

Har row ko pehle ki saari rows se milao aur har baar dono taraf clean karo. 200 rows par ye lagbhag 20,000 baar hai, ek zile ki 100,000 rows par paanch arab baar.

### Optimal

Do sets rakho, ek mein rows jaisi likhi hain aur ek mein unke cleaned roop. Har row ke liye pehle set se poochho, phir doosre se, aur row ko dono mein daalo. Doosre set se poochhne se pehle dekho ki name aur phone sach mein hain.

## Code likho

Input padho, `read_sheet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Pehle clean karna aur phir ek hi baar mein duplicates hataana. Tab numbers paste hui row aur dobara type hui row mein fark nahi bata paate, aur ek gaanv ke saare bina phone wale patients ek ho jaate hain.

**Do log ek hain ya nahi, ye poochhte waqt khaali khaali ke barabar nahi hota.**
