## Samasya

**Chaar chhoti lists mein batao ki aaj ke columns pichhli sahi sheet se kaise alag hain.**

```text
Input
1
{"before": [{"name": "Design No", "type": "text"}, {"name": "Net Wt", "type": "decimal"}, {"name": "Size", "type": "whole"}], "now": [{"name": "design no", "type": "text"}, {"name": "Size", "type": "text"}, {"name": "Finish", "type": "text"}]}

Output
{"changed": [["size", "whole", "text"]], "lost": ["net wt"], "new": ["finish"], "twice": []}
```

Ek column aaya, ek gaya aur ek ka type badla. `Design No` doosri tarah likha hai, par wahi column hai, isliye kisi list mein nahi hai.

## Samasya samjho

- Heading insaan type karta hai, isliye milane se pehle use saaf karte hain.
- `empty` ka matlab hai ki aaj hume type nahi pata.
- Ek naam ke do columns khatarnaak hain, kyunki dict chup chaap ek hi rakhta hai.

> **Note:** Ye check sirf headings aur types dekhta hai. Iska kharcha na ke barabar hai aur ek bhi row padhne se pehle chalta hai.

## Hal tak pahuncho

### Example 1: chudiyon ka karkhana jo ek column jodta hai

Pehle: `metal` text, `size` whole. Ab: `Size` decimal, `Polish` text, `Metal` empty. Naam se dekho to `polish` naya hai aur kuch gaya nahi. `size` whole se decimal hua, isliye batana hai. `metal` aaj khaali hai, isliye nahi batana.

**Kyun ye example?** Position se dekhte to teeno columns alag lagte, aur maalik note padhna hi chhod deta.

### Brute force

Har column ke liye doosri poori sheet mein wahi saaf naam dhoondho. 40 columns par ye kaafi tez hai, par code khud ko dohraata hai aur ek naam ka doosra column bhool jaana aasaan hai.

### Optimal

Har sheet ke liye saaf naam se type tak ek dict banao. Aaj ki sheet mein pehla type rakho aur jo naam dobara aaye use note karo. Phir aaj ke naamon par ek chakkar `new` deta hai, aur purane naamon par ek chakkar `lost` aur `changed`.

## Code likho

Input padho, `compare_columns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b + w) per case hai aur extra space O(b + w) hai.

Aam galti: Aaj ka dict ek hi line mein bana dena. Ek naam ke do columns mein aakhri jeet jaata hai, aur dohri heading kabhi dikhti nahi.

**Columns ko naam se milao, aur khaali column ko anjaan maano, badla hua nahi.**
