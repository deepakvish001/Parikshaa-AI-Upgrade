## Samasya

**Spreadsheet ki dinon ki ginti ko wapas date aur time banao.**

```text
Input                                                     Output
1                                                         ["2024-01-01", "2024-01-02", "2024-01-01 18:00", "2026-03-04", null]
{"cells": [45292, 45293, 45292.75, "2026-03-04", null]}
```

`45292` jaana hua din hai, `45293` agla din, aur din ka `0.75` hissa 18:00 hai.

## Samasya samjho

- Ek cell ki date pata ho to poora column pakka ho jaata hai.
- Number, number ki tarah bhi aa sakta hai aur text ki tarah bhi.
- `not yet` jaise shabd yard ki khabar hain, isliye rakhe jaate hain.

> **Note:** Kuch purani sheets chaar saal baad se ginti shuru karti hain. Isliye poocho ki ek cell kya dikhata hai, yaad kiye hue constant par bharosa mat karo.

## Hal tak pahuncho

### Example 1: chhote tent house ki kiraye ki sheet

45294.041667 lo. 1440 se guna karne par 65223420.0005 minute, round karke 65223420. Ye 45294 din aur 60 minute hain: 3 January 2024, 01:00.

**Kyun ye example?** Time 01:00 likha gaya tha, aur chhota sa bacha hissa use chhe digit mein rakhne se aaya.

### Brute force

Poore fraction lo, aadha minute jodo aur kaato. Jawab sahi hai, par kaam ke hisaab se bhaari hai.

### Optimal

1440 se guna karo aur ek baar round karo. Phir 1440 se bhaag do: quotient dinon ki ginti hai, bacha hua din ka minute. Ginti mein se 45292 ghatakar 1 January 2024 mein jodo.

## Code likho

Input padho, `read_handovers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Din bina round kiye number se lena aur time round kiye hue se. Tab din ke bilkul ant ka handover 24 ghante peeche chala jaata hai.

**Sabse chhoti unit par ek baar round karo, uske baad baanto.**
