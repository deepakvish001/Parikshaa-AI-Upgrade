## Samasya

**Har flight par wo sabse chhoti fee batao jisse koi round trip zero se neeche na rahe.**

```text
Input     Output
3 3       20
1 2 -40
2 3 10
3 1 -30
```

Ek hi loop hai, 3 flights ka, total -60. Fee ki har unit 3 jodti hai, to 20 units chahiye.

## Samasya samjho

- Fee har li gayi flight par judti hai, isliye lambe loops par zyada ginti hai.
- Total nahi, total ko flights ki ginti se bhaag dena matter karta hai.
- Jo flight kisi loop par nahi, wo kabhi matter nahi karti.

> **Note:** Sabse bura loop dhoondhna zaroori nahi. Bas di hui fee ke liye haan ya na batana hai.

## Hal tak pahuncho

### Example 1: alag lambai ke do loops

Ek 2 flights ka loop total -6 aur ek 6 flights ka total -12 lo. Pehle ko fee 3 chahiye aur doosre ko sirf 2, to jawab 3 hai jabki doosre ka total zyada neeche hai.

**Kyun ye example?** Isse dikhta hai ki loops ko total se sort karna galat hai.

### Brute force

Saare loops likho, har ek ki zaroori fee nikaalo aur sabse badi rakho. Loops ki ginti phat jaati hai, to ye sirf chhote network check karta hai.

### Optimal

Fee badhane se kabhi paying loop nahi banta, to jawab "kam" aur "kaafi" ko baant deta hai. 0 aur sabse bade cashback ke beech binary search karo, jo pakka kaam karta hai. Fee test karne ke liye har airport ko 0 do aur fee jodkar saari flights n passes relax karo. n-va pass bhi badle to paying loop bacha hai. Ye kareeb 14 tests hain, har ek me 1000 flights par zyada se zyada 200 passes.

## Code likho

Input padho, `smallestFee` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-fee-stops-money-loops-run]]

Time complexity O(n · m · log W) hai aur extra space O(n + m) hai.

Aam galti: fees ko 0 se ek ek try karna, ya sirf airport 1 ko zero dena aur baaki loops miss karna.

**Jab haan/na wala check monotone ho, to seedha nikaalne ke bajaye boundary search karo.**
