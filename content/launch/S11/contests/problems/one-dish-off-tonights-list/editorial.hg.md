## Samasya

**Ek listed dish hatao taaki powered cable kam se kam ho.**

```text
Input       Output
6 3         15 4
1 2 2 1 5
4 3 9 2 6
3 4 6
```

Saari cables powered hain. 9 length wali cable sirf dish 4 use karti hai, aur yahi sabse badi private length hai, to 24 - 9 = 15 bachta hai.

## Samasya samjho

- Cable tab powered hai jab uske aage koi listed dish ho.
- Dish `d` hatane se wahi cables band hoti hain jinke aage `d` akeli listed dish hai.
- Jawab powered total minus sabse badi bachne wali length hai.

> **Note:** Powered set paths ka union hai, isliye do paths ki saanjhi cable ek hi baar ginti hai.

## Hal tak pahuncho

### Example 1: ek fork aur uski poonchh

Cables lo 2-1 length 4, 3-2 length 2 aur 4-2 length 7, aur dishes 3 aur 4 listed. Dish 3, 4 aur 2 ke neeche count 1, 1 aur 2 hai. Dish 3 ke khaate me 2 aur dish 4 ke me 7. Total 13 hai, to dish 4 hatane par 6 bachta hai.

**Kyun ye example?** 4 length wali saanjhi cable kisi bhi dish ko hatane par powered rehti hai, walk me yahi dikhta hai.

### Brute force

Har listed dish hatakar baaki sab ke paths dobara mark karo. 40000 dishes aur bahut listed hon to ye karib ek billion steps hai.

### Optimal

Har parent ka number chhota hai, to `n` se 2 tak ka loop subtree ko parent se pehle poora karta hai. Neeche ki listed dishes ki ginti aur unke numbers ka sum rakho. Count 0 se zyada ho to cable powered hai. Count theek 1 ho to sum usi akeli dish ka number hai, length uske saved me jodo. Aakhir me sabse bade saved wali listed dish chuno, barabari me chhota number.

## Code likho

Input padho, `bestDrop` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-dish-off-tonights-list-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: dish ki sirf aakhri cable ko free maanna. Uske upar ki poori private chain bhi band hoti hai.

**Poochho ki edge par kaun nirbhar hai; agar sirf ek node, to edge usi ko de do.**
