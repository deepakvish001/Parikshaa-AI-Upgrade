## Samasya

**Tree me do time wale raaston ke liye wo pehla pal aur jagah batao jahan bags saath hon.**

```text
Input         Output
5 3           3 2 3
1 2           -1
2 3           2 2 2
3 4
2 5
1 4 0 4 1 0
1 4 2 5 3 0
1 3 0 5 3 0
```

Jode 1 me saanjha hissa 1 se 4 tak ka poora raasta hai. Bags dono siron se second 0 par aate hain, to 1.5 seconds baad belt 2-3 ke andar cross karte hain.

## Samasya samjho

- Pal ka dugna print hota hai, isliye har jawab integer hai.
- Aakhri junction ke baad bag hat jaata hai.
- Belt ke andar cross karna bhi mulaqat hai.

> **Note:** Tree me do raaston ka saanjha hissa ek lagataar path hota hai ya kuch nahi.

## Hal tak pahuncho

### Example 1: ulte bags, der se shuruaat

1 se 6 tak ki chain lo. Ek bag second 0 se 1 se 6 jaata hai, doosra second 2 se 6 se 1. Pehla junction 1 par second 0 par hai, doosra wahan second 7 par hota. Average 3.5 hai, to wo junctions 4 aur 5 ke beech cross karte hain.

**Kyun ye example?** Der se shuruaat crossing point ko beech se hata deti hai.

### Brute force

Dono raaste kadam kadam chalna har jode par n tak leta hai, kul 300 million steps.

### Optimal

c aur d ko a se b wale raaste par project karo: har projection teen lowest common ancestors me sabse gehra hai. Dono ek hi junction dein to check karo ki wo doosre raaste par hai. Siron p aur q ko pehle bag ke kram me rakho, aur distances se har bag ka p par time nikaalo. Same direction: gap kabhi nahi badalta, to saath pahunchna zaroori hai. Ulti: gap har second 2 ghatta hai, to mulaqat average time par hai, aur tabhi sahi jab wo p aur q ke beech pade. Junction binary lifting se milta hai.

## Code likho

Input padho, `firstMeetings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-suspect-bags-first-meeting-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: ye bhool jaana ki dono bags abhi saanjhe hisse par hone chahiye.

**Pehle dono raaston ko saanjhe hisse tak kaato, phir timing ek line ka hisaab hai.**
