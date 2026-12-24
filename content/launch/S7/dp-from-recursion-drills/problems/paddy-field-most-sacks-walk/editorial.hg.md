## Samasya

**Upar-baayen se neeche-daayen plot tak right ya down chalkar sabse zyada bore batao.**

```text
Input   Output
2 3     11
1 5 2
4 1 3
```

Do baar right aur phir down chalne par 1, 5, 2 aur 3 load hote hain, yaani 11. Baaki do raaste 10 aur 9 dete hain.

## Samasya samjho

- `field` har plot ke bore row by row deta hai.
- Har chakkar theek r + c − 1 plots se guzarta hai.
- Bore kabhi negative nahi hote.

> **Note:** State: plot (i, j). Transition: uske bore plus upar aur baayen ke best me se bada. Base case: pehla plot.

## Hal tak pahuncho

### Example 1: do rows aur do columns ka khet

Rows 3, 1 aur 6, 2 lo. Pehli row se 3 aur 4 milte hain. Doosri row me baayen plot ko 3 + 6 = 9 milta hai. Aakhri plot ko 2 + max(4, 9) = 11.

**Kyun ye example?** Right wala pehla step chhota dikhta hai, aur behtar raasta pehle down jaata hai. Isse pata chalta hai ki dono taraf compare karna zaroori hai.

### Brute force

Start se recursion karo aur dono moves try karo. Har step par raaste lagbhag double hote hain, aur 300 by 300 khet me itne raaste hain ki koi computer unhe chal nahi sakta.

### Optimal

Bahut se raaste ek hi plot se guzarte hain, aur wahan pahunchne ka best tareeka hamesha wahi hai, to use ek baar store karo. Plots ko padhne ke kram me bharo, tab upar aur baayen taiyaar milte hain. Row bharte waqt `best[j]` me abhi upar wali value hai aur `best[j−1]` me baayen wali, isliye ek row kaafi hai.

## Code likho

Input padho, `mostSacks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:paddy-field-most-sacks-walk-run]]

Time complexity O(r · c) hai aur extra space O(c) hai.

Aam galti: greedy tareeke se zyada bhare padosi ki taraf jaana. Chhota plot kisi bahut bhare plot tak le ja sakta hai.

**Right ya down wale grid me har cell sirf upar aur baayen se padhta hai.**
