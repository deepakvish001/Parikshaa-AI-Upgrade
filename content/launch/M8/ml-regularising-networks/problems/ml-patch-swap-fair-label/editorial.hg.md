## Samasya

**Har photo mein ek box bharo aur har photo ko wahi label do jo uske pixels ke hisaab se banta hai.**

```text
Input               Output
1                   10 2 3 40 50 60
2 2 3 2             0.66666667 0.33333333
swap 0              1 2 3 40 5 6
10 20 30 40 50 60   0.16666667 0.83333333
1 2 3 4 5 6
0 1
1 0
0 2 2 2
1 0 1 1
```

Pehla box 4 pixels maangta hai, par photo ke andar sirf 2 hain. Isliye 6 mein se 2 pixels partner ke hain aur label 0.666667 aur 0.333333 hai.

## Samasya samjho

- Box ke chaar numbers uska beech aur poora size hain, kone nahi.
- `partner` isi batch ki ek jagah hai, aur uski photo waisi hi li jaati hai jaisi aayi thi.
- `cover` mode mein partner ka koi kaam nahi.

> **Note:** Dono tareeke model ko poori photo dekhne par majboor karte hain. Swap use ye kehna bhi sikhata hai: "zyada ye, thoda wo".

## Hal tak pahuncho

### Example 1: kone mein ek box

Photo mein 4 rows aur 5 columns hain, 20 pixels. 3 by 3 ke box ka beech row 0, column 4 par hai. Wo rows -1 se 1 aur columns 3 se 5 maangta hai. Rows 0 aur 1 aur columns 3 aur 4 bachte hain: 4 pixels. Hissa 4/20 = 0.2 hai, 9/20 nahi.

**Kyun ye example?** Aadhe se zyada box kat jaata hai, isliye ginne ke dono tareekon mein bada farq dikhta hai.

### Brute force

Har pixel se poochho ki wo box mein hai ya nahi. Kaam utna hi hai, par har pixel par Python loop asli training mein dheema padta hai.

### Optimal

Rows ke liye true ya false ki table banao, `(n, height)`, aur columns ke liye `(n, width)`. Broadcasting se judkar ye poore batch ka ek mask dete hain. Photo ke baahar ke pixels isme aate hi nahi, isliye kaatne ka alag step nahi chahiye. Mask se pixels chuno, aur har photo par uska average hi hissa hai.

## Code likho

Input padho, `patch_photos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · height · width) hai aur extra space O(n · height · width) hai.

Aam galti: Label ke liye maange gaye box ka `h · w` lena. Border par model ko tab bataya jaata hai ki partner jitna dikh raha hai usse zyada hai.

**Jo pixels chipkaye wo gino, jo maange the wo nahi.**
