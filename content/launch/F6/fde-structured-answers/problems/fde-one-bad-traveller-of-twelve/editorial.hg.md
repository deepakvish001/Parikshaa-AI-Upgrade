## Samasya

**List ko do hisson mein baanto: jo travellers book ho sakte hain, aur jin jagahon ko insaan dekhe.**

```text
Input
2
{"items": [{"name": "Asha Rao", "age": 34}, {"name": "Om Rao", "age": "five"}, {"name": " Leela Rao ", "age": 61}, {"name": "Tara Rao", "age": 1, "with": "asha rao"}]}
{"items": [{"name": "Imran Khan", "age": 28}, {"name": "", "age": 30}, {"name": "Imran khan", "age": 28}]}

Output
{"bad": [{"place": 2, "why": "age"}], "good": [{"age": 34, "name": "Asha Rao"}, {"age": 61, "name": "Leela Rao"}, {"age": 1, "name": "Tara Rao"}]}
{"bad": [{"place": 2, "why": "name"}, {"place": 3, "why": "repeat"}], "good": [{"age": 28, "name": "Imran Khan"}]}
```

Number ki jagah ek text aaya to ek traveller gaya, chaar nahi. Naam saaf ho kar aate hain, aur jagah model ki list mein gini jaati hai.

## Samasya samjho

- `place` di gayi list mein jagah hai, taaki agent use dhoondh sake.
- Har galat item ki ek hi wajah hai, pehli jo baithe.
- Chhota bachcha doosre item par nirbhar hai, baaki sab sirf pehle walon par.

> **Note:** `bad` list agent ko do ya model ko wapas bhejo. Items ko chupchaap mat hatao: parivaar ko airport par pata chalega.

## Hal tak pahuncho

### Example 1: judwa bachchon wala couple

Jagah 1 par Kia hai, 1 saal, Dev ke saath. Jagah 2 par Dev, 33. Jagah 3 par phir Kia, 1 saal. Pehla chakkar batata hai ki jagah 3 repeat hai aur Dev adult hai. Doosra chakkar jagah 1 ke liye Dev ko paata hai. Do achhe hain aur jagah 3 galat.

**Kyun ye example?** Bachcha adult se pehle hai, isliye upar se ek chakkar jagah 1 ka faisla nahi kar sakta.

### Brute force

Har jagah ka faisla alag se karo aur har baar poori list dhoondho. Jawab sahi hai, par har bachcha har item ko phir se dekhta hai, aur wo sab phir se repeats dhoondhte hain.

### Optimal

Ek baar chalo aur item ki apni galtiyan aur repeats tay karo; jo adults paas hue unke naam likho. Ab saare adults pata hain. Dobara chalo, bachchon ko un naamon se milao, aur dono lists kram se bharo.

## Code likho

Input padho, `sort_travellers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Har naam ko sambhaalne wala maan lena. Tab bachcha aise insaan ke saath book hota hai jo khud book hi nahi hua.

**Pehle uska faisla karo jo akela khada hai, phir uska jo us par nirbhar hai.**
