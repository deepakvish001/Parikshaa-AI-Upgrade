## Samasya

**Kai chhoti attentions chalao, har ek apne hisse ke columns par, unke results saath-saath rakho aur ek aakhri matrix se milao.**

```text
Input            Output
1                17.000000 2.000000
1 2 2 2          13.192029 2.000000
1.0000 0.0000    0.880797 0.119203
0.0000 1.0000    0.500000 0.500000
0.0000 0.0000
2.0000 0.0000
1.0000 0.0000
0.0000 3.0000
10.0000 1.0000
20.0000 3.0000
1.0000 0.0000
1.0000 1.0000
```

Head 0 sirf column 0 padhta hai aur head 1 sirf column 1. Word 1 ke liye dono heads ke scores barabar hain, isliye 15 aur 2 milte hain, aur aakhri matrix unse 17 aur 2 banati hai.

## Samasya samjho

- Head ke columns paas-paas hote hain, isliye ek word ke numbers apne kram mein rehte hain.
- Scale mein ek head ka size `s` lagta hai, kyunki har score sirf `s` products ka jod hai.
- Weights mein head ka axis pehle hai, phir charcha ka.

> **Note:** Zyada heads ka matlab zyada products nahi: scores ka kharch 1 head aur 8 heads ke liye barabar hai, kyunki har head chhota ho jaata hai.

## Hal tak pahuncho

### Example 1: chaar numbers ki ek row

Row 5, 6, 7, 8 ko 2 heads mein baanto to tukde (5, 6) aur (7, 8) bante hain. Teen words ka head 0 phir har word ka pehla tukda rakhta hai. Attention ke baad word ke dono tukde phir saath khade hote hain.

**Kyun ye example?** Isse dikhta hai ki kaatne se do words kabhi nahi milte.

### Brute force

Har head ke columns kaat kar listeners aur words par loop chalao. 1200 words aur 24 numbers ke saath scores ke liye lagbhag 35 million products hain aur values ke liye utne hi: plain Python ke liye bahut dheema.

### Optimal

(b, n, heads, s) mein reshape karo aur (heads, b, n, s) tak transpose karo. Matrix product aakhri do axes par chalta hai, isliye ek line saari score tables deti hai. Aakhri axis par softmax lo, V se multiply karo, (b, n, heads, s) tak transpose karo, (b, n, d) mein reshape karo aur WO se multiply karo.

## Code likho

Input padho, `many_ears` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(b n^2 d) hai aur extra space O(b n^2 heads) hai.

Aam galti: Seedhe (heads, b, n, s) mein reshape kar dena. Shape sahi hai aur kuch crash nahi hota, par tab head ke paas poore words hote hain, har word ka tukda nahi.

**Reshape tukde karta hai, transpose jagah badalta hai, aur jodna yahi do kadam ulta karna hai.**
