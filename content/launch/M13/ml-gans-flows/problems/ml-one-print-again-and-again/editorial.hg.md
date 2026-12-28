## Samasya

**Achhe prints gino, jin designs ka achha print hai wo gino, aur achhi ginti ki barabar mix se KL doori nikalo.**

```text
Input                         Output
2                             3 2 0.462098
5 3 2 2.0000                  0 0 1.386294
0.0000 0.0000
4.0000 0.0000
0.0000 6.0000
0.5000 1.0000 0.5000
0.5000 0.0000
0.0000 1.0000
2.0000 0.0000
4.0000 2.0000
0.0000 4.5000
1 4 1 1.0000
0.0000
1.0000
2.0000
3.0000
0.2500 0.2500 0.2500 0.2500
9.0000
```

Design 1 ko do achhe prints milte hain aur design 2 ko ek, isliye hisse 2/3, 1/3 aur 0 hain aur KL 2/3 log 2 = 0.462098 hai.

## Samasya samjho

- Sabse paas ka centre seedhi doori se chuna jaata hai; spread sirf uske baad lagta hai.
- Line par pada print achha hai, aur barabari mein chhota index jeetta hai.
- Koi achha print na ho to hisse bante hi nahi, isliye rule se jawab log k hai.

> **Note:** Teeno numbers alag baat batate hain. Saare prints achhe ho sakte hain aur phir bhi ek hi design covered ho.

## Hal tak pahuncho

### Example 1: scale par teen stamp

Centres 0, 5 aur 9, sab spreads 1, r = 1, prints 0.5, 0, 5.5, 7. Pehle do 0 wale design ke liye achhe hain aur 5.5 design 5 ke liye achha hai. Print 7 centre 5 aur 9 ke barabar paas hai, 5 mein jaata hai aur 2 door hai, isliye kharab hai. Ginti 2, 1, 0 hai: teen achhe, do covered, KL 0.462098.

**Kyun ye example?** Isme ek barabari hai, ek kharab print hai aur ek design jo kabhi bana hi nahi.

### Brute force

Har print ke liye centres aur coordinates par loop chalao. 20,000 prints, 50 centres aur 3 coordinates par ye Python mein 3 million steps hain.

### Optimal

Prints ko shape `(n, 1, d)` do aur centres ko `(1, k, d)`; farq ka shape `(n, k, d)` hai, aur aakhri axis par squares ka sum saari doori de deta hai. Centres par `argmin` design chunta hai. Squared distance ko `r` guna us design ke spread ke square se compare karo, `bincount` se gino, aur 0 se badi ginti par `p log(p k)` jodo.

## Code likho

Input padho, `variety` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k d) hai aur extra space O(n k d) hai.

Aam galti: Barabar mix se compare karte waqt bina print wale designs ko chhod dena. Barabar hissa saare k designs ke liye 1/k hai, gayab designs ke liye bhi.

**Achhe prints kaafi nahi; ye bhi poocho ki alag alag kitne hain.**
