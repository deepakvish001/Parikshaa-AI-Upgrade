## Samasya

**List ka sabse lamba naam dhundo jo strip ke letters mitaa kar ban sake.**

```text
Input      Output
sitapura   sitar
4
puri
sitar
tapur
pura
```

sitapura me s, i, t, a aur r isi kram me aate hain, aur t, a, p, u, r bhi. Dono naam 5 letters ke hain. sitar alphabet me pehle aata hai, isliye wo tapur se jeetta hai.

## Samasya samjho

- Mitaane ke baad bache letters ka kram wahi rehta hai.
- Naam ke letters strip me saath saath hona zaroori nahi.
- Pehle length dekhte hain, alphabet sirf barabari todta hai, aur `-` ka matlab kuch fit nahi hua.

> **Note:** Har naam poori strip se jaancha jaata hai. Ek naam me use hua letter doosre ke liye khatam nahi hota.

## Hal tak pahuncho

### Example 1: ek strip aur teen chhote naam

Strip `mela` aur naam `ml`, `lm`, `ea` lo. `ml` ke liye m dhundo, phir uske baad l: fit ho gaya. `lm` ke liye l dhundo, phir uske baad m: hai hi nahi. `ea` me e aur phir a mil jaate hain. `ea` aur `ml` dono 2 letters ke hain, to jawab `ea` hai.

**Kyun ye example?** Isse dikhta hai ki kram matter karta hai aur barabari alphabet se tootti hai, list ke kram se nahi.

### Brute force

Strip aur har naam ke beech longest common subsequence ki table sahi hai, par iska kharcha strip length guna naam length hai. 1000 naamon par ye karib 500 million cells hain.

### Optimal

Naam par ek pointer `j` rakho. Strip par chalo, aur jab bhi strip ka letter `name[j]` ke barabar ho, `j` aage badhao. `j` naam ke end tak pahunche to naam fit hai. Pehla milne wala letter lena safe hai, kyunki isse baaki letters ke liye sabse lambi strip bachti hai. Phir naam ko ab tak ke best se compare karo.

## Code likho

Input padho, `longestName` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-telegram-strip-longest-run]]

Time complexity O(k · |s|) hai aur extra space O(total length of the names) hai.

Aam galti: sabse badi length wala pehla naam rakh lena. List sorted nahi hai, isliye dono naamon ko words ki tarah compare karo.

**Subsequence check karne ke liye do pointers aur ek pass chahiye, table nahi.**
