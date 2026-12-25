## Samasya

**Theek `k` puzzles chuno taaki box ke saath total weight guna total price sabse chhota ho.**

```text
Input         Output
5 2 1 2       119
5 4 12 10 1
7 12 5 10 8
```

Puzzle 1 aur 5 se 7 gram aur 17 rupaye bante hain, to 119. Sabse halki kit ka bill 132 aur sabse sasti kit ka 252 hai.

## Samasya samjho

- Har kit ek point hai: poora weight daayein, poora price upar.
- Dono numbers kabhi negative nahi, to neeche aur baayein hona behtar hai.
- Box saare points ko bas ek jaisa khiskata hai.

> **Note:** Saari kits likhna namumkin hai, par unme corners kam hi hote hain.

## Hal tak pahuncho

### Example 1: teen akele puzzles

`k = 1` lo, box nahi, aur puzzles (1, 10), (10, 1), (3, 3). Dono siron ka bill 10 hai. Unki line par weight + price = 11 hai, aur (3, 3) 6 ke saath neeche hai. Uska bill 9 hai, sabse achha.

**Kyun ye example?** Jeetne wala na sabse halka hai na sabse sasta, aur ek line use dikha deti hai.

### Brute force

`k` puzzles ka har group try karo. 1000 puzzles ke liye is ginti me saikdon digits hain.

### Optimal

Girte segment par product pahaad jaisa hota hai, to sabse chhoti value kisi sire par hai. Isliye hull ka koi corner jeetta hai. Do pata corners ki line ki direction `x, y` lo, aur `x*a + y*b` ki `k` sabse chhoti values chuno. Agar ye kit line ke strictly neeche hai, to ye naya corner hai, aur dono hisse phir dekhe jaate hain. Warna neeche kuch nahi hai.

## Code likho

Input padho, `smallestProduct` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:puzzle-kit-weight-times-price-run]]

Time complexity O(h · n log n), h is the number of corners hai aur extra space O(n) hai.

Aam galti: sabse chhota `a*b` pehle lena. Bill sums ko guna karta hai, akele puzzles ko nahi.

**Concave goal corner par jeeta jaata hai, aur corner bas ek sort door hai.**
