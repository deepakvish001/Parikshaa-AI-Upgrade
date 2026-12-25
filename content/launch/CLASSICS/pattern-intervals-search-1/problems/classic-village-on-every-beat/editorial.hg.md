## Samasya

**Sabse chhota code batao jo har sorted list me ho.**

```text
Input         Output
3 5           6
2 4 6 9 12
1 6 6 8 9
3 6 9 11 14
```

Code 6 pehli list ka pehla aisa code hai jo baaki do lists me bhi hai, to wahi jawab hai.

## Samasya samjho

- Har list chhote se bade kram me sorted hai.
- Ek list me dohraya code phir bhi ek hi list gina jaata hai.
- Kuch common na ho to jawab `-1` hai.

> **Note:** Jawab sirf pehli list ka code ho sakta hai, isliye baaki values ko candidate banane ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: do chhoti lists aur ek teesri

Lists 1 5 7, 2 5 8 aur 5 6 7 lo. Candidate 1: doosri list 2 se shuru hai, jo 1 se bada hai, to fail. Candidate 5: doosri list 5 par pahunchti hai aur teesri 5 se shuru hai. Teeno me hai.

**Kyun ye example?** Isse dikhta hai ki pointers wahin rehte hain aur agle candidate ke liye dobara kaam aate hain.

### Brute force

Pehli list ke har code ko baaki har list me shuru se dhundo. 50000 codes ki do lists me ye karib 2.5 billion comparisons hain.

### Optimal

Candidates badhte kram me aate hain, isliye har doosri list me dekhne ki jagah sirf daayein jaati hai. Candidate `x` ke liye pointer ko chhoti values ke aage le jao. Koi list khatam ho jaaye to bade candidate wahan milenge hi nahi, to jawab `-1`. Har pointer par `x` ho to wahi lautao. Har pointer zyada se zyada `c` baar chalta hai, to kul kaam lagbhag `r · c` hai. Agla sawaal har list me binary search ka hota hai, jo pehli list chhoti hone par faydemand hai.

## Code likho

Input padho, `commonVillage` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-village-on-every-beat-run]]

Time complexity O(r · c) hai aur extra space O(r) hai.

Aam galti: kisi code ki kul copies ginna, jisse ek list ki teen copies teen lists lagne lagti hain.

**Jab candidates sirf badhte hain, to pointers ko peeche jaane ki zaroorat nahi padti.**
