## Samasya

**Roles wali baat-cheet ko numbers ki ek row mein badlo, aur marks wahan lagao jahan bolne wala badalta hai.**

```text
Input                 Output
2                     0 1 11 12 4 2 20 21 22 23 4 3
2 1                   0 1 15 4 2 30 31 4 3 40 4
2 11 12
customer 3 20 21 22
customer 1 23
3 0
1 11
system 1 15
customer 2 30 31
agent 1 40
```

System turn nahi aaya, isliye default 11 12 aage lagta hai. Ids 20 se 23 do turns mein aayi thi, phir bhi customer ka ek hi block hai. Jawab khula hai, isliye row 3 par khatam hoti hai.

## Samasya samjho

- Bina ids wala system turn bhi maujood hai, isliye default nahi lagta.
- Marks role badalne par lagte hain, har turn par nahi.
- Khule jawab ka end mark nahi hota.

> **Note:** Model bilkul isi shape ki rows se seekhta hai. Use karte waqt marks thode bhi alag hon to jawab kharab ho jaate hain.

## Hal tak pahuncho

### Example 1: ek chhoti shikayat

Default 50, turns agent 60 aur agent 61, open. System turn jodo: 0 1 50 4. Agent ka block 3 se shuru hota hai, phir 60, phir 61. Wo khula rehta hai, isliye row 0 1 50 4 3 60 61 hai.

**Kyun ye example?** Aakhri block pehle se agent ka hai, aur isi case mein galti se doosra mark lag jaata hai.

### Brute force

Pehle blocks jama karo, phir unhe number dar number likho. Ye kaafi tez hai; bas khule ant ke liye alag case chahiye.

### Optimal

Likhne se pehle list poori karo: system turn na ho to aage lagao, aur jawab kholna ho to khaali agent turn jodo. Phir ek hi walk kaafi hai. Role badle to purana block band karo aur naya mark likho. Aakhri end mark sirf band row mein lagta hai. Saare tukde ant mein ek baar jodo.

## Code likho

Input padho, `talk_row` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total ids) hai aur extra space O(total ids) hai.

Aam galti: Khule jawab ko end mark se band kar dena. Model ko tab poora ho chuka jawab dikhta hai aur uske paas bolne ko kuch nahi bachta.

**Marks wahan lagte hain jahan bolne wala badle, aur khula jawab wahin rukta hai jahan agent bolna shuru karta hai.**
