## Samasya

**Do aise konon ke beech ki deewarein gino jo padosi nahi hain aur jinke tukdon ke area ka fark D se zyada nahi.**

```text
Input   Output
4 1     2
0 0
4 0
4 4
0 4
```

Square me har diagonal dono taraf 8 chhodta hai, to jawab 2 hai.

## Samasya samjho

- Kone anticlockwise aate hain aur polygon strictly convex hai.
- Deewar diagonal hoti hai, side kabhi nahi.
- Jawab karib 800 million tak ja sakta hai, aur 10^15 ke paas ke doubled area ko 64 bits chahiye.

> **Note:** Shart deewar ke dono taraf se ek jaisi hai, to dono siron se ginkar aadha karna safe hai.

## Hal tak pahuncho

### Example 1: chaar kone wala khet

Kone (0,0), (3,0), (2,1), (0,1) lo. Area 2.5 hai. Ek diagonal 1.5 aur 1 chhodta hai, fark 0.5. Doosra bhi 1 aur 1.5 chhodta hai. D = 0 par koi nahi maana jata, aur D = 1 par dono.

**Kyun ye example?** Isse dikhta hai ki area aadhe par khatam ho sakta hai, isliye integers ko double karna padta hai.

### Brute force

Har patthar ka pair try karo aur doosre ke chalne ke saath area rakho. 40000 pattharon par ye karib 800 million pairs hain.

### Optimal

T poore area ka do guna ho, aur a patthar i se j tak anticlockwise tukde ka do guna. Deewar tab maani jaati hai jab |2a − T| ≤ 2D. i fix ho to j badhne par a badhta hai, isliye maane gaye j ek block banate hain. i aage badhe to usi j ke liye a ghatta hai, isliye block sirf aage khisakta hai. Shoelace ke prefix sums se a ek step me milta hai.

## Code likho

Input padho, `countCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dividing-the-panchayat-field-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: area ko 2 se divide karke floating numbers lena, aur phir theek D fark wali deewarein chhod dena.

**Convex polygon me diagonal se kata area har sire ke hisaab se ek hi taraf badhta hai.**
