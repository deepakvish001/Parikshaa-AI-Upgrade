## Samasya

**Dono best khelen to pehle painter ka total minus doosre ka total nikalo.**

```text
Input       Output
5 2         1
0 3 1 4 2
```

Meera 1 ya 2 push kar sakti hai. 1 push se booth 2 par jaane ke baad Farhan ko 2 push karke booth 4 par jaana padta hai, aur Meera phir 1 push karke booth 5 par jaati hai. Use 3 + 2 milte hain aur Farhan ko 4, to lead 1 hai. Doosra pehla push haarta hai.

## Samasya samjho

- Jis painter ki baari hai, use pahunche hue booth ke points milte hain.
- Sirf pichhle push ki length band hoti hai.
- Jiske paas koi legal push nahi, uspar game khatam.

> **Note:** Penalty bhi majboori hai: legal push hote hue painter baari chhod nahi sakta.

## Hal tak pahuncho

### Example 1: teen booth aur ek push length

`k = 1` aur points `0, 5, 100` lo. Booth 3 se koi push nahi, to value 0. Booth 2 se ek hi push hai, length 1, value 100. Booth 1 se push ki value 5 minus booth 2 ki value, jab length 1 band ho. Wo value 0 hai, kyunki aur koi push nahi. To jawab 5 hai, -95 nahi.

**Kyun ye example?** Isse dikhta hai ki ban game ko jaldi khatam kar sakta hai.

### Brute force

Har booth aur har band length ke liye value rakho aur har push try karo. Ye lagbhag n guna k square steps hain, 80000 ke liye bahut slow.

### Optimal

Band length tabhi matter karti hai jab wahi best push ho. To har booth ke liye best value, uski length, aur second best chahiye. Peeche se chalte hue booth j pichhle booths ke liye `a[j] - best[j]` ka hai. Sirf ek booth, jo j ki best length door hai, `a[j] - second[j]` paata hai. Agle k booths ka heap aur ye special entries O(log n) me top do dete hain. Jab `j` ka ek hi push ho aur wo points ghatata ho, to ban faydemand hai: tab `j` ko heap me uske special source ke baad daalo.

## Code likho

Input padho, `bestLead` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:paint-trolley-push-not-repeate-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki ek hi push wala booth, us length ke band hote hi, dead end ban jata hai.

**Jab niyam ek hi choice band kare, to do best jawab kaafi hain.**
