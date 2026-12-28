## Samasya

**Ek output cell ko layers ke stack mein peeche tak le jao aur batao ki use kaunse pixels dikhte hain.**

```text
Input     Output
1         4 7 2 0.000000
7 2 2     0 3
3 2 1 1   3 6
3 1 1 1
0 3
```

Cell 0 ek padding jagah aur pehle do cells padhta hai, jinhe pixels 0-1 aur 1-3 dikhte hain, isliye box 0 se 3 hai; bina siron wali strip par wo 7 chauda hota.

## Samasya samjho

- Field, jump aur centre strip ke siron ko nahi dekhte.
- Box dekhta hai: sirf asli pixels gine jaate hain.
- Beech ki layer ki padding khaali hai, isliye uske neeche jo bhi ho wo chhup jaata hai.

> **Note:** Engineers training se pehle inhi numbers se dekhte hain ki network ko poori plate dikh sakti hai ya nahi.

## Hal tak pahuncho

### Example 1: 8 pixels ki strip

Pehli layer `(2, 2, 0, 1)` hai: 4 cells ko 0-1, 2-3, 4-5, 6-7 dikhte hain. Field 2 hai, centre 0.5 aur jump 2. Doosri layer `(3, 1, 0, 1)` hai. Uska kernel 2 pixels ke 2 kadam leta hai, isliye field 2 + 4 = 6 aur centre 0.5 + 2 = 2.5. Uska cell 1 cells 1, 2, 3 padhta hai aur use 2 se 7 dikhta hai.

**Kyun ye example?** Isse dikhta hai ki doosri layer ka kernel jump ke kadam leta hai, pixel ke nahi.

### Brute force

Har pooche gaye cell se padhi jagahon ka set lekar peeche chalo. 60,000 cells aur hazaaron pixels ke view par ye bahut dheema hai.

### Optimal

Ek baar aage chalo. Layer se pehle har cell ko apne peeche ka sabse chhota aur sabse bada pixel pata hai. Naya cell apni padhi asli jagahon par sabse chhota aur sabse bada leta hai, aur sab padding ho to kuch nahi. `(size, k)` shape ki jagahon ki table ye kaam saare cells ke liye ek saath karti hai. Saath mein `field` `d(k-1)` jumps badhta hai, `centre` `d(k-1)/2 - p` jumps khisakta hai, aur uske baad hi jump stride se guna hota hai.

## Code likho

Input padho, `view_of_cells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k L) hai aur extra space O(n k) hai.

Aam galti: Field ko 0 aur `n - 1` par kaat dena. Isse padding cell ko wo pixels dikhne lagte hain jo stride ne chhod diye the.

**View ko jump se naapo, par asli box layer dar layer nikaalo.**
