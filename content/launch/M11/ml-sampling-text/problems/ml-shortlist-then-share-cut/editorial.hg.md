## Samasya

**Words ki list ko do baar kaato, pehle ginti se aur phir hisse se, aur jo bache usme se diye gaye numbers se draw karo.**

```text
Input                 Output
1                     2
4 3 0.6 2             3 2
0.00 0.69 1.10 1.39   0.571996 0.428004
0.5 0.9
```

Teen sabse achhe words ke chances 0.445, 0.333 aur 0.221 hain. Pehle do milkar 0.6 paar karte hain, isliye wahi bachte hain, aur 0.5 aur 0.9 se words 3 aur 2 nikalte hain.

## Samasya samjho

- Pehla cut kram mein jagah dekhta hai, doosra chance ka hissa.
- Jo word `p` tak pahunchta hai wo bachta hai, isliye kam se kam ek word hamesha rehta hai.
- `u` 0 ho to draw mein sabse achha word aata hai.

> **Note:** Tay ginti ajeeb words ki lambi poonch ko rokti hai; hisse ka cut khud chhota ho jaata hai jab computer ko pakka pata ho.

## Hal tak pahuncho

### Example 1: chaar words aur ek draw

Scores 2, 1, 0, -1, `k` 3 aur `p` 0.9. Shortlist ke chances 0.665, 0.245 aur 0.090 hain. Totals 0.665 aur 0.910 hain, isliye do words bache. `u` 0.8 ke liye 0.8 guna 0.910 yaani 0.728 se compare karo: doosra word nikla, aur uska aakhri chance 0.245 / 0.910 = 0.269 hai.

**Kyun ye example?** Chaaron words par totals 0.644, 0.881 aur 0.968 hain, isliye wahan hissa naapne se galti se teen words bachte.

### Brute force

Har draw ke liye bache words par dobara chalo. 40,000 bache words aur 20,000 draws par ye 800 million steps tak hai.

### Optimal

Ghatte score mein stable sort karo, taaki barabar scores id ke kram mein rahen. `exp` se pehle sabse bada score ghata do; chances nahi badalte aur overflow nahi hota. Running totals kabhi girte nahi, isliye binary search wo pehla total dhoondhti hai jo `p` ke barabar ya zyada ho. Doosri binary search saare draws ke liye ek saath wo pehla total dhoondhti hai jo `u` guna aakhri bache total se zyada ho.

## Code likho

Input padho, `draw_from_shortlist` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + d log n) hai aur extra space O(n + d) hai.

Aam galti: Sirf wo words rakhna jinka total abhi `p` se kam hai. Tab paar karne wala word kho jaata hai, aur jab sabse achha word akela `p` paar kare to kuch bachta hi nahi.

**Ek kram aur running totals ka ek array dono cuts aur har draw ke kaam aata hai.**
