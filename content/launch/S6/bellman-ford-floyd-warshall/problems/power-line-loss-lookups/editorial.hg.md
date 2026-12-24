## Samasya

**Do substations ke beech sabse chhote loss ke bahut saare sawaalon ka jawab do.**

```text
Input   Output
4 6 2   3
1 2 1   2
2 3 1
3 4 1
1 3 5
2 4 5
1 4 9
1 4
4 2
```

Chain 1, 2, 3, 4 me 1 + 1 + 1 = 3 ka loss hai, to 9 wali seedhi line kaam nahi aati. 4 se 2 ke liye chain 4, 3, 2 ka loss 2 hai.

## Samasya samjho

- Lines dono direction me chalti hain, isliye substations ulta karne par bhi table wahi rehti hai.
- Ek jodi ke beech kai lines ho sakti hain; sirf sabse chhoti kaam ki hai.
- Substation khud tak 0 loss me pahunchta hai.

> **Note:** 100 substations me sirf 10000 jodiyan hain, isliye sab ek baar nikaal lena faayde ka sauda hai.

## Hal tak pahuncho

### Example 1: ek stop se faayda

Teen substations lo: line 1-2 ka loss 4, 2-3 ka 5 aur 1-3 ka 20. Table me 1 aur 3 ke liye pehle 20 hai. Jab substation 2 ko beech me allow karte hain, to 4 + 5 = 9 us 20 ki jagah le leta hai.

**Kyun ye example?** Poori table isi ek chhote step se banti hai.

### Brute force

Har sawaal ke liye a se saari lines par loss phailao jab tak kuch na badle. Har sawaal me 2000 lines par n rounds tak lag sakte hain, aur sawaal 10000 hain, jo bahut slow hai.

### Optimal

d me seedhi lines bharo, diagonal par 0 aur baaki jagah bahut bada number. Har substation k ke liye baari baari se har jodi ke liye poochho ki k se hokar jaana sasta hai ya nahi. Step k ke baad table un chains ke liye sahi hai jinke beech ke stops pehle k substations me hain. Saare n steps ke baad har chain cover ho jaati hai. Ye kareeb das lakh chhote steps hain, aur phir har sawaal ek lookup hai.

## Code likho

Input padho, `lossAnswers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:power-line-loss-lookups-run]]

Time complexity O(n³ + q) hai aur extra space O(n²) hai.

Aam galti: k wala loop baaki do ke andar rakhna. Tab jodi ka faisla un chhote tukdon se pehle ho jaata hai jinki use zaroorat hai.

**Nodes kam aur sawaal zyada hon to all-pairs table banao, beech ka stop sabse bahar wale loop me.**
