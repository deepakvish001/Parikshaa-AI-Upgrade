## Samasya

**Padhne wale ko jawab se seedhe us page par le jao jahan rule hai.**

```text
Input
1
{"book": {"folder": "https://rules.sarvodaya.example/", "file": "Hostel Rules.pdf", "front": 0, "pages": [0, 900, 2100, 3300]}, "start": 2500}

Output
{"label": "page 3", "link": "https://rules.sarvodaya.example/Hostel%20Rules.pdf#page=3"}
```

Jagah 2500, 2100 aur 3300 ke beech hai, isliye passage file ke teesre page par hai.

## Samasya samjho

- `start` us din se rakha jaata hai jab document passages mein kaata gaya tha; uske bina page nahi mil sakta.
- Link mein file wala page jaata hai, label mein chhapa hua.
- File ka naam log type karte hain: spaces, `#`, `%` aur Hindi akshar sab milte hain.

> **Note:** Passage agle page tak ja sakta hai. Pehla character faisla karta hai, kyunki padhna wahin se shuru hota hai.

## Hal tak pahuncho

### Example 1: cover aur contents page wali handbook

Front 2, pages 0, 0, 300, 800 se shuru. Start 300: teen pages 300 par ya pehle shuru hote hain, isliye file page 3 hai aur chhapa hua 1. Start 299 file page 2 par hai, jo front page hai.

**Kyun ye example?** Yahan ek character idhar udhar hone se page badal jaata hai, isliye galat tulna turant dikhti hai.

### Brute force

Har page ka shuru aur ant nikalo, aur wo page dhoondho jiske andar `start` hai. Scan kiye hue page ka hissa khaali hota hai, wo kabhi nahi chuna jaata. Ek link ke liye ye tez hai.

### Optimal

Pages pehle se kram mein hain, isliye binary search bata deti hai ki kitne pages `start` par ya usse pehle shuru hote hain. Wahi ginti file ka page hai. Label ke liye `front` ghatao, aur naam ko percent form mein likho.

## Code likho

Input padho, `page_link` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(log p) per case hai aur extra space O(1) hai.

Aam galti: `Circular #14.pdf` ka `#` address mein chhod dena. Browser address wahin kaat deta hai aur `Circular ` naam ki file maangta hai.

**Machine ke liye file mein gino, aur padhne wale ke liye chhape hue number mein.**
