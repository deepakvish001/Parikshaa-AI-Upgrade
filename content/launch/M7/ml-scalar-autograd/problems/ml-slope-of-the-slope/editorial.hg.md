## Samasya

**Ek recorded program ki value, uske slopes aur ek disha mein un slopes ke badalne ki tezi nikaalo.**

```text
Input     Output
1         18.000000
2 4       12.000000 9.000000
leaf 3    16.000000 6.000000
leaf 2
pow 0 2
mul 2 1
1 2
```

Slopes 2xy aur x ka square, 12 aur 9 hain. (1, 2) ki disha mein pehla 4 + 12 = 16 se aur doosra 6 se badalta hai.

## Samasya samjho

- Pehli line `f` hai, tape ka aakhri node.
- Disha doosri line ke slopes ko nahi badalti; wo sirf teesri line ke mods ko wazan deti hai.
- Baad ki leaves constants hain aur print nahi hoti.

> **Note:** Jo optimizers loss ka mod dekhte hain wo isi product se kaam chalate hain, kyunki das lakh weights wale model ki poori table mein das lakh guna das lakh jagah hoti hain.

## Hal tak pahuncho

### Example 1: ek cube

Maan lo f x ka cube hai, x = 2 aur d = 1. Power ka push slope ko 3 guna x ka square likhta hai, value 12, aur ye entry apne parent x ko jaanti hai. Use settle karne par 6x = 12 milta hai.

**Kyun ye example?** Ek input se khata chhota rehta hai, phir bhi dikhta hai ki slope x se bana ek result hai.

### Brute force

Value, do rates aur rate ka rate tape mein saath le jao, har input ke liye ek baar. Ye sahi hai, par 400 inputs ka matlab 4000 nodes par 400 chakkar.

### Optimal

Jab push entries se kaam karta hai, to har slope apni history ke saath khate par hota hai. Disha tay hai, isliye slope guna `d` ka sum ek number hai, aur uske slopes hi chahiye wale mods hain. Isliye inputs kitne bhi hon, do baar settle karna kaafi hai. Beech mein pehle slopes nikaal lo aur dono results ke neeche sab kuch wipe karo.

## Code likho

Input padho, `bend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) hai aur extra space O(k) hai.

Aam galti: tanh ke push mein `out.value` likhna. Pehle slopes sahi aate hain, par local slope constant lagta hai aur mod ka ek hissa kho jaata hai.

**Jo slope khate par bana hai, usse uska apna slope bhi poocha ja sakta hai.**
