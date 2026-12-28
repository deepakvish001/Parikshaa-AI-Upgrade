## Samasya

**Tasting rounds chalao, jeetne wali recipe dhoondo, har recipe ki plates gino aur regret naapo.**

```text
Input                 Output
1                     2 16.000000
4 3 8 20              1 3 15 1
6 5 4
8 3 6
7 9 8
4 10 10
5.50 6.00 7.50 8.00
```

Chaar recipes ko do rounds chahiye. Ek ek plate ke baad recipe 1 aur 2 rukti hain, do do plates aur milne par 2 jeetti hai. Aakhri 12 plates bhi usi ki hain. Sach mein recipe 3 sabse achhi hai, par ek kharab plate ne use jaldi bahar kar diya.

## Samasya samjho

- `L` pehle round se pehle tay hota hai aur badalta nahi.
- `n` nayi plates ginta hai, par average ab tak ki saari tasting plates ka hai.
- Neeche round karne se bachi plates winner ki banti hain.

> **Note:** Saari recipes mein barabar baantne se zyada plates un recipes par jaati hain jo saaf kamzor hain. Halving wahi plates ant ki kaante ki takkar ko deta hai.

## Hal tak pahuncho

### Example 1: teen recipes

Budget 12, teen recipes, sizes 3 aur 2, yaani do rounds. Round 1 mein 12 / 6 = 2 plates har ek ko, totals 9, 14, 11: recipe 0 bahar. Round 2 mein 12 / 4 = 3 plates har ek ko, marks ka sum 15 aur 19: totals 29 aur 30. Recipe 2 jeetti hai, jabki wo peeche thi.

**Kyun ye example?** Odd ginti se dikhta hai ki kaunsa aadha rukta hai, aur aakhri round se dikhta hai ki marks kyun jode jaate hain.

### Brute force

Har baar jab ek recipe ko jaana ho, har recipe ke saare marks phir se jodo. 256 recipes par wahi marks sau se zyada baar jodne padte hain.

### Optimal

Bachi hui saari recipes ki plates barabar hain, isliye totals averages jaisa hi compare karte hain, aur poore numbers se tie exact rehti hai. Kitne columns use hue ye yaad rakho, sirf naye jodo, aur ghatte total par stable sort karo. Pehla aadha rakho, upar round karke. Ant mein bachi saari plates winner ko do, aur har ginti ko sabse bade asli average se uske farq se multiply karo.

## Code likho

Input padho, `taste_and_serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k c + k log k) hai aur extra space O(k) hai.

Aam galti: Har round ko zero marks se shuru karna. Tab aakhri round akela faisla karta hai, aur pehle ki plates bekaar gayi.

**Saaf kamzor par kam kharch karo aur aakhri takkar walon par sabse zyada.**
