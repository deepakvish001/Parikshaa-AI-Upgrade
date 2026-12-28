## Samasya

**Columns ke ek degree tak ke saare products tay kram mein banao, aur unhe banaye bina gino.**

```text
Input     Output
1         5
2 2 2 0   1.500000 1.000000 2.500000 0.500000 5.000000
1 3       2.000000 -1.000000 4.000000 -2.000000 1.000000
2 -1      9
2         25
3 2 0
5 3 1
```

Room `1 3` se 1, 3, 1, 3, 9 bante hain aur room `2 -1` se 2, -1, 4, -2, 1. Mean har column mein upar se neeche liya jaata hai.

## Samasya samjho

- Kram jawab ka hissa hai: model har jagah ke liye ek weight seekhta hai.
- `once` har us list ko hatata hai jismein koi number dohraya ho, sirf squares ko nahi.
- `how_many` ko sirf `d`, `degree` aur `once` chahiye, data kabhi nahi.

> **Note:** In naye columns par seedhi line wala model purane columns mein mud sakta hai. Keemat chaudai hai: 1000 columns degree 3 tak hi 167 million se zyada products dete hain.

## Hal tak pahuncho

### Example 1: ek room jahan a = 2 aur b = 3

Degree 3 tak repeat ke saath: 2, 3, phir 4, 6, 9, phir 8, 12, 18, 27. Ye 2 + 3 + 4 = 9 products hain, aur C(5, 3) - 1 = 9.

**Kyun ye example?** Do columns se har degree ka pattern dikhta hai, aur ginti haath se jaanchi ja sakti hai.

### Brute force

Har room aur har product ke liye 8 tak numbers ek ek karke guna karo. 15,500 rooms aur 1,286 products par ye Python mein kareeb 133 million multiplications hain.

### Optimal

Degree dar degree chalo. Lists `combinations_with_replacement` se aati hain, ya switch on ho to `combinations` se, pehle se dictionary kram mein. Har product pichhli degree ka ek product guna ek poora column hai, isliye ek array multiplication mein banta hai. Repeat wali ginti ke liye ones ka ek khayali column jodo: har product $d + 1$ columns par theek degree $g$ ka ban jaata hai, yaani C(d + g, g), minus sirf ones wala product.

## Code likho

Input padho, `column_products` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · D) hai aur extra space O(n · D) hai.

Aam galti: "Zyada se zyada ek baar" ko "square nahi" padhna. Product $x_0 x_0 x_1$ pure power nahi hai, phir bhi ek column do baar leta hai.

**Pehle columns gino, phir unhe un columns se banao jo tumhare paas pehle se hain.**
