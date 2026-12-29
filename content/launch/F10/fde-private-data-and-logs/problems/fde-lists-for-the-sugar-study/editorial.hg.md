## Samasya

**Har row ko uske insaan ka code do aur sirf chaar fields bahar jaane do.**

```text
Input
1
{"study": "sugar", "word": "kept-in-the-drawer", "rows": [{"card": "LP-20417", "phone": "+91 55500 12345", "name": "Kavita Rao", "month": "2026-01", "test": "HbA1c", "value": 71}, {"phone": "5550012345", "name": "KAVITA rao", "month": "2026-04", "test": "HbA1c", "value": 68}, {"card": "lp 20417", "phone": null, "month": "2026-07", "test": "HbA1c", "value": 64}, {"phone": "5550067890", "name": "Arun Rao", "month": "2026-07", "test": "glucose", "value": 102}]}

Output
[{"month": "2026-01", "test": "HbA1c", "value": 71, "who": "2ea69960fef8"}, {"month": "2026-04", "test": "HbA1c", "value": 68, "who": "2ea69960fef8"}, {"month": "2026-07", "test": "HbA1c", "value": 64, "who": "2ea69960fef8"}, {"month": "2026-07", "test": "glucose", "value": 102, "who": "b08d48efb273"}]
```

Doosri row mein card nahi hai, par pehli row uske pair ko `LP20417` se jodti hai, isliye dono ka code ek hai, aur row 3 ka bhi. Arun ka phone aur naam alag hai aur use doosra code milta hai.

## Samasya samjho

- Teeno fields saaf karne ke baad milaye jaate hain, jaise likhe the waise kabhi nahi.
- Pair ka card kaunsa hai, ye sirf card wali rows sikha sakti hain.
- Jo row kisi ka naam nahi batati uska `who` khaali hai.

> **Note:** Phone number ka saada hash kuch nahi chhupata: numbers itne kam hain ki sab try kiye ja sakte hain. `seal` ke andar ka secret word ise rokta hai, isliye wo lab se kabhi bahar nahi jaata.

## Hal tak pahuncho

### Example 1: ek pair aur do cards

Rows: pair P bina card ke, pair P card A ke saath, pair P card B ke saath. Pehli walk ke baad P ke cards A aur B hain. Doosri walk mein row 1 chun nahi sakti, isliye use pair P ka code milta hai.

**Kyun ye example?** Ek aur row aane se pehle wali row ka jawab badal jaata hai.

### Brute force

Bina card wali har row ke liye uske pair ke cards poori list mein phir dhoondho. Jawab sahi hai, par kharcha rows guna rows hai.

### Optimal

Ek baar chalo aur har pair ke cards ka set rakho. Phir dobara chalo: card ho to wahi, warna wo pair jiska theek ek card hai, warna pair, warna koi nahi. Phir chaar fields ki nayi row banao.

## Code likho

Input padho, `study_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case hai aur extra space O(r) hai.

Aam galti: Row copy karke `card`, `phone` aur `name` delete karna. Tab "Arun comes on Mondays" jaisa remark college ko chala jaata hai.

**Pehle insaan tay karo, phir chhupao, aur ye likho ki kya ja sakta hai, ye nahi ki kya nahi.**
