## Samasya

**Naape hue aamon se, jinmein kuch labels galat hain, seekho ki naye aur saaf aamon ki kism kaise batayein, aur unmein se 90% par ek dhyaan se bane model se sehmat raho.**

```text
Input          Output
1              1 2 1
6 2 2 3
250 0.0200 1
270 0.0180 1
260 0.0190 1
400 0.0080 2
420 0.0100 2
390 0.0090 2
255 0.0185
430 0.0075
265 0.0210
```

Pehla aur teesra naya aam kism 1 ki tarah halka aur khatta hai, doosra kism 2 ki tarah bhaari aur meetha.

## Samasya samjho

- Har kism ka apna base aur apne weights hain, aur sab ek saath train hote hain.
- Jawab ke liye sirf scores ki aapas ki tulna maayne rakhti hai.
- Expert ki galtiyan zyada tar kismon ke beech mein hoti hain aur har taraf khinchti hain.
- Kai naap saath badhte aur ghatte hain, isliye jis kism ka average aam sabse paas ho wo bolne se mushkil cases mein lagbhag aadhe hi jawab sahi aate hain.

> **Note:** 90% har case mein alag gina jaata hai. Jo model saat cases mein perfect ho aur aathve mein fail, wo pass nahi hota.

## Hal tak pahuncho

### Example 1: kachche numbers kyun fail hote hain

Ek case mein price per tonne 45000 ke paas hai aur acid 0.0125 ke paas. Ek step weight ko miss guna naap se badalta hai. Rate 0.1 ke ek step ke baad pehla weight hazaaron se hilta hai aur doosra lagbhag 0.001 se. Scores millions se uchhalte hain, saare chances 0 ya 1 ho jaate hain, aur acid ko bolne ka mauka hi nahi milta.

**Kyun ye example?** Formulas mein koi galti nahi hoti, isliye log galti ko galat jagah dhoondte hain.

### Brute force

Usi scaling ke saath seedhe loops chhote cases par wahi jawab dete hain. 8000 aam, 7 naap aur 6 kismon par kuch sau steps lagbhag sau million multiplications hain.

### Optimal

Naapi hui rows se har column ka mean aur deviation nikaalo aur dono tables ko unhi se scale karo; deviation 0 ho to 1 lo. 1 ka ek column jodo. Har step scores banata hai, exponentials se pehle har row ka sabse bada score ghatata hai, row ke sum se bhaag karta hai, aur weights ko `A.T @ (P - Y) / n` ke ulta chalata hai. Weights ko un naapon ke chhote farq seekhne hote hain jo saath chalte hain, isliye bahut kam ya bahut chhote steps kaafi nahi. Pichhle steps ki yaad ise tez karti hai: tab lagbhag 300 steps kaafi hain. Newton ke steps ya exact solver bhi bar tak pahunchte hain.

## Code likho

Input padho, `guess_kinds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d K steps) hai aur extra space O(n (d + K)) hai.

Aam galti: Naye aamon ko unke apne mean se scale karna. Jab zyada tar ek hi kism ke hon, to wo mean usi kism ke beech mein hota hai, aur aadhe aamon ko doosra naam mil jaata hai.

**Pehle ek scale, purane aur naye ke liye wahi scaling, phir softmax ko seekhne do.**
