## Samasya

**Bina koi frame copy kiye ek reel ke chhote aur chhote views kaise lein?**

```text
Input       Output
5 3         3 8 6 16
4 8 2 6 1   3 8 6 23
1 2 3       2 9 6 15
2 3 9
1 2 10
```

Pehla cut frame 2 ko point karta hai, length 3. Write ke baad wo 8, 9, 6 padhta hai. Aakhri cut start ko ek frame aage le jaata hai aur bache frames rakhta hai.

## Samasya samjho

- `from` current view ke andar ginta hai, reel ke andar nahi.
- Bahut bada count clip ho jaata hai.
- View reel ko hi padhta hai, isliye writes usme dikhte hain.

> **Note:** `count` aur `from` ek billion tak ho sakte hain.

## Hal tak pahuncho

### Example 1: cut ke andar cut

Reel 3, 1, 4, 1, 5 lo. `cut(view, 2, 4)` 1 ko point karta hai aur length 4 hai. Phir `cut(view, 3, 9)` do frames aage jaata hai: start reel ka chautha frame hai, do frames bache hain, to length 2 aur view 1, 5.

**Kyun ye example?** doosra cut pehle view se ginta hai, aur clip hota hai.

### Brute force

View ki positions ki list rakho aur har cut par nayi list banao. Sahi hai, par har baar 2000 entries tak copy hoti hain aur ye chhup jaata hai ki kuch hilane ki zaroorat hi nahi.

### Optimal

Slice do values hai. View ke andar wale cut ke liye naya pointer `s.ptr + (from - 1)` hai aur bache frames `s.len - (from - 1)`; length unme aur `count` mein se chhoti. Aise hi compare karo aur `from` ko `count` mein mat jodo, numbers chhote rehte hain. `from` end ke paar ho to length 0. `total` `ptr` se `ptr + len` tak chalta hai.

## Code likho

Input padho, `cut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: current view ki length ke bajaye reel ke `n` se clip karna, jisse cut wo frames dikhata hai jo view mein the hi nahi.

**Slice kisi aur ke data par ek start aur ek length hai.**
