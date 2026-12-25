## Samasya

**Row ke andar kam se kam kitne swaps se har row badhte order me aayegi, ye nikaalo.**

```text
Input           Output
7               3
5 9 4 6 2 8 7
2 3
4 5
6 7
0 0
0 0
0 0
0 0
```

Upar wali row me ek student hai. Row 2 me 9 4 hai aur ek swap chahiye. Row 3 me 6 2 8 7 hai aur do chahiye. Jawab 3 hai.

## Samasya samjho

- `left[i]` aur `right[i]` batate hain ki student `i` ke neeche kaun hai; 0 matlab koi nahi.
- Swap ek row ke kisi bhi do students me ho sakta hai, sirf padosiyon me nahi.
- Rows alag alag hain, isliye unke jawab jud jaate hain.

> **Note:** Row ka left se right order tree se aata hai, student numbers se nahi.

## Hal tak pahuncho

### Example 1: ek row jo ek hi cycle hai

Row 30 10 20 lo. Sorted me ye 10 20 30 hai. Position 0 ko value position 1 se milti hai, position 1 ko 2 se, aur 2 ko 0 se. Ye 3 length ka ek cycle hai, to 2 swaps lagte hain.

**Kyun ye example?** Galat jagah wale students ka aadha yahan sirf 1 deta hai, jo galat hai.

### Brute force

Row ki saari arrangements try karo, har round me ek swap aur, jab tak sorted row na mile. 16000 students ki row ki arrangements bahut zyada hain.

### Optimal

Tree ko queue se level by level chalo. Har row ki positions ko values se sort karo. Isse pata chalta hai ki har jagah apni value kahan se leti hai, aur ye links cycles banate hain. Ek swap cycle ko todta hai aur cycles ki ginti zyada se zyada ek badhata hai. Sorted row me cycles utne hote hain jitne students. To m length ke cycle ko m - 1 swaps chahiye, aur itne kaafi hain.

## Code likho

Input padho, `fewestSwaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-hostel-rows-fewest-swa-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: galat jagah wale students gin kar aadha karna, jo 3 ya badi length ke cycles par fail hota hai.

**Sort ke kam se kam swaps = length minus cycles ki ginti.**
