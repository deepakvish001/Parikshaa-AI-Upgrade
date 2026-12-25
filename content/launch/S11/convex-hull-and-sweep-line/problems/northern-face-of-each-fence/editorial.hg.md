## Samasya

**Har fence ke liye batao ki uske east-west failaav ka kitna hissa aisa hai jiske north me koi fence nahi.**

```text
Input        Output
3            7 3 2
0 0 10 0
2 3 5 4
7 -2 12 -2
```

x = 0 se 2 tak pehli fence top par hai, 2 se 5 tak doosri, 5 se 10 tak phir pehli, aur 10 se 12 tak teesri. To jawab 7, 3 aur 2 hain.

## Samasya samjho

- Fence uske west sire aur east sire se di jaati hai.
- Sirf x axis wali length ginti hai, isliye wo whole number hai.
- Chhupi fence ko 0 milta hai.

> **Note:** Do padosi end-places ke beech fences ka set aur unka order same rehta hai.

## Hal tak pahuncho

### Example 1: lambi fence ke upar ek chhoti chhat

Fences (0, 0) se (6, 0) aur (1, 2) se (3, 2) lo. End places 0, 1, 3 aur 6 hain. 0 se 1 tak lambi wali top par hai. 1 se 3 tak chhoti. 3 se 6 tak phir lambi. Jawab 4 aur 2 hain.

**Kyun ye example?** Isse dikhta hai ki chhupi fence upar wali ke khatam hone par phir dikh sakti hai.

### Brute force

Map ko saare siron par kaato aur har patti me har fence check karo. 20000 fences ke liye ye lagbhag 80 crore checks hain.

### Optimal

Siron ko x se sort karo, ends pehle aur starts baad me. Sweep line se kati fences ko south-se-north order me rakho. Fences cross nahi karti, to order sahi bana rehta hai. Har end place handle karne se pehle pichli jagah se ab tak ki doori top fence me jodo. Fence shuru karne ke liye binary search karo: fence `j` naye left sire ke south me hai jab cross product kahe ki point `j` ke upar hai. Right sire se wahi search khatam hone wali fence dhoondhti hai. Wahan insert ya remove karo.

## Code likho

Input padho, `seenLengths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:northern-face-of-each-fence-run]]

Time complexity O(n log n) comparisons hai aur extra space O(n) hai.

Aam galti: fences ko ek fixed height, jaise left y, se ek baar sort karna. Tirchi fences alag x par alag tarah compare hoti hain.

**Jo segments cross nahi karte unka order bana rehta hai, to ek sorted list kaafi hai.**
