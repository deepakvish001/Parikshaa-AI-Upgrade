## Samasya

**Zigzag board par square 1 se aakhri square tak sabse kam throws batao.**

```text
Input      Output
3          2
-1 -1 -1
-1 -1 -1
-1 -1 8
```

3 by 3 board par square 3 se square 8 tak jump hai. 2 phenkne par tum 8 par ho, aur 1 phenkne par 9 par. Jawab 2 hai.

## Samasya samjho

- Board upar wali row se diya hai, par numbering neeche baayen se shuru hoti hai.
- Har throw tum chunte ho, isliye ye best case hai, kismat nahi.
- Ek throw me ek hi jump lagta hai, chahe destination par bhi jump ho.

> **Note:** Jump neeche bhi le ja sakta hai, isliye squares badhte kram me visit nahi hote.

## Hal tak pahuncho

### Example 1: trap wala 3 by 3 board

Maan lo square 4 se neeche 1 tak jump hai aur square 5 se upar 8 tak. Square 1 se throws 2, 3, 1, 8, 6 aur 7 tak pahunchate hain. 8 se ek aur throw 9 tak. Yani 2 throws kaafi hain.

**Kyun ye example?** Ek jump madad karta hai aur ek nuksaan, isliye die par sabse bada number chunna safe rule nahi hai.

### Brute force

Theek k throws me pahunchne wale saare squares rakho aur k + 1 ka set banao, 90000 squares par 90000 baar tak. Ye billions of steps hain.

### Optimal

Har throw ki cost 1 hai, isliye breadth-first search jab kisi square ko pehli baar chhuti hai, tab sabse kam throws lage hote hain. Square 1 queue me daalo. Agle 6 squares me har ek ke liye neeche se row aur column nikaalo, odd rows me column palto, jump ek baar lo, aur naya square ho to queue karo.

## Code likho

Input padho, `minThrows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-festival-board-fewest-run]]

Time complexity O(n²) hai aur extra space O(n²) hai.

Aam galti: destination se doosra jump lena, ya bhool jaana ki har doosri row ulti chalti hai.

**Har step ki barabar cost aur sabse kam steps ka sawaal matlab breadth-first search.**
