## Samasya

**Noise wale dinon se daam ki smooth curve seekho aur bina daam wale dinon par uski value do.**

```text
Input                                                         Output
1                                                             56.000000000 41.000000000 41.000000000 49.000000000
10 4
1 2 3 5 6 8 10 12 13 14
89.00 76.00 65.00 49.00 44.00 40.00 44.00 56.00 65.00 76.00
4 7 9 11
```

Rows bilkul 40 plus din 8 se doori ke square par hain, isliye fit ki hui curve chaar naye dinon par 56, 41, 41 aur 49 deti hai.

## Samasya samjho

- Rows mein noise hai, isliye har dot se guzarna lakshya nahi hai.
- Zyada se zyada do baar mudne wali curve degree 3 tak ka polynomial hai.
- Bar tumhari chook ko curve ke apne phailaav se naapta hai, har case mein alag.

> **Note:** Model ko linear isliye kehte hain ki anjaan weights sirf columns se guna hokar judte hain. Columns khud jitne chaho mude ho sakte hain.

## Hal tak pahuncho

### Example 1: serial number 45000 ke paas ke din

Din 45000, 45010, 45020 lo. Beech 45010 hai aur aadhi chaudai 10, isliye wo -1, 0 aur 1 ban jaate hain. Unke squares 1, 0, 1 hain aur cubes -1, 0, 1. Naya din 45015 ban jaata hai 0.5, square 0.25 aur cube 0.125.

**Kyun ye example?** Isse dikhta hai ki bahut bade din chhote columns ban jaate hain jo ek doosre se saaf alag hain.

### Brute force

Haath se bahut saari curves aazmao aur sabse kam galti wali rakho. Chaar anjaan numbers mein har ek ki 100 values bhi lo to har case mein 100 million curves hain.

### Optimal

Dinon ko pehle aur aakhri pata din se shift aur scale karo. Columns 1, z, z ka square aur z ka cube banao. Ek baar least squares solve karo. Naye dinon ke liye wahi columns banao, pata dinon wale shift aur scale se, aur weights se guna karo.

## Code likho

Input padho, `season_price` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: 45210 ka cube seedha le lena. Chaaron columns lagbhag ek hi disha ke ho jaate hain, aur solver mudne wala hissa kho deta hai.

**Columns ko modo, weights ko linear rakho, aur power lene se pehle scale karo.**
