## Samasya

**Ek depot ke badle ek stall ka wo swap dhoondo jo kul bill ko sabse zyada ghatata hai.**

```text
Input   Output
2       0 4 4
6 2     -1 -1 4
0 0
1 0
2 0
10 0
11 0
12 0
0 1
6 2
0 0
1 0
2 0
10 0
11 0
12 0
1 4
```

Dono depots baayein taraf hain, isliye daayein wala group 9, 10 aur 11 deta hai jab tak ek depot wahan nahi jaata.

## Samasya samjho

- Jawab ka pehla number depot list mein position hai, doosra stall index.
- Swap ke baad saare stalls phir se chunte hain, wo bhi jinka depot khula rehta hai.
- "Strictly chhota" hi swap aur `-1 -1` ke beech faisla karta hai.

> **Note:** Yahan depot hamesha ek asli stall hai, mean ki tarah nahi. Isliye koi bhi distance chalti hai, aur ek door ka stall use bahut kam kheenchta hai.

## Hal tak pahuncho

### Example 1: line par teen stalls

Stalls 0, 5 aur 6 par, depots 0 aur 5 par, bill 1. 5 wale stall ki pehli distance 0 aur doosri 5 hai. 5 band karke 6 kholo: wo stall min(1, 5) = 1 deta hai, baaki 0. Bill phir 1 hai, isliye jawab `-1 -1 1` hai.

**Kyun ye example?** Isme dono yaad rakhi distances kaam aati hain aur ant abhi ke bill ke saath tie par hota hai.

### Brute force

Har pair ke liye poora bill jodo. 3,000 stalls aur 1,000 depots par 2 million pairs hain, har ek mein 3 million distances.

### Optimal

`first` aur `second` ek stall ki do sabse chhoti depot distances hain. min(new, `first`) ke column sums har band hone wale depot ke liye ek saath kaam aate hain. Band depot ke liye min(new, `second`) - min(new, `first`) jodo, sirf uske apne stalls par. Har stall ek hi depot ka hai, isliye ye table par ek hi pass hai.

## Code likho

Input padho, `best_swap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 + n k) hai aur extra space O(n^2) hai.

Aam galti: Pehle kholne ke liye sabse achha stall chunna aur baad mein band karne wala depot. Sabse achhe pair mein dono akele sabse achhe choice na hon, ye ho sakta hai.

**Doosri choice yaad rakho, phir pehli ko band karne ka hisaab muft mein milta hai.**
