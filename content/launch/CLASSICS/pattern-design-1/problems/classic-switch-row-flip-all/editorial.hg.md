## Samasya

**Switch ki commands chalao aur line ke baare me sawaalon ke jawab do.**

```text
Input   Output
4 8     1
on 2    3
count   2
flip    1
count   0
off 1
count
any
all
```

Light 2 chalu hoti hai, ginti 1. Flip se 3 ho jaati hai. Light 1 band hoti hai, to 2 chalu hain: `any` 1 kehta hai aur `all` 0.

## Samasya samjho

- Lights 1 se number hoti hain aur shuru me sab band hain.
- `on`, `off` aur `flip` kuch print nahi karte.
- `all`, `any` aur `count` ek-ek number print karte hain.

> **Note:** Jo command light ki maujooda haalat hi maange, use ginti nahi badalni chahiye.

## Hal tak pahuncho

### Example 1: do commands ke beech ek flip

5 lights lo. Light 5 chalu karo: ginti 1. Flip: lights 1 se 4 chalu hain aur ginti 4. Light 5 ko phir chalu karo: ab wo sach me badalti hai, ginti 5. Flip: sab band aur ginti 0.

**Kyun ye example?** Isse dikhta hai ki flip ke baad wahi command asar kar sakti hai.

### Brute force

Har light rakho aur har flip par sabko badlo. Das lakh lights aur hazaaron flips arabon steps hain.

### Optimal

Flip par lights ko chhuo mat. Ek flag rakho jo batata hai unhe kaise padhna hai: light tab chalu hai jab stored value flag se alag ho. Flip flag ko palatta hai, aur ginti n minus ginti ho jaati hai. `on` aur `off` me pehle asli haalat padho. Badalni ho tabhi wo value rakho jo flag ke saath sahi padhi jaaye, aur ginti ek se badlo. Phir `all` matlab ginti n ke barabar, aur `any` matlab ginti 0 se badi.

## Code likho

Input padho, `flip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-switch-row-flip-all-run]]

Time complexity O(1) per command, O(n + q) in all hai aur extra space O(n) hai.

Aam galti: flag laga hone par bhi `on` ke liye 1 rakhna. Wo value ab band padhi jaati hai.

**Sab par badlaav ho to use ek baar likho aur padhte waqt lagao.**
