## Samasya

**Rows me `a` lamps aur columns me `b` lamps ki strips flip karo, aur batao kam se kam kitne lamps jale reh sakte hain.**

```text
Input     Output
3 4 3 2   1
0100
1001
1111
```

Row modulo 2 aur column modulo 3 se fold karke board `001` aur `000` banta hai: baaki jale lamps kat jaate hain. Ek lamp bachta hai, aur lines ki koi choice use saaf nahi karti.

## Samasya samjho

- Ek kadam khisakti strip sirf do lamps badalti hai, jo `a` ya `b` door hain.
- To jala lamp row me `a` aur column me `b` kadam kood sakta hai.
- Ek hi folded jagah ke do lamps kat jaate hain.

> **Note:** Fold me kuch khota nahi. Har folded lamp ek asli lamp par baith sakta hai, aur har asli strip ek poori folded line hai.

## Hal tak pahuncho

### Example 1: ek board jo poora kat jaata hai

Rows `1100110` aur `0000000` lo, `a = 4` aur `b = 2`. Jale columns 1, 2, 5 aur 6 fold hokar 1, 2, 1 aur 2 bante hain. Barabar jagah kat jaati hai, to folded board poora bujha hai aur jawab 0 hai.

**Kyun ye example?** Isse dikhta hai ki door ke lamps ek doosre ko kaat dete hain, to asli board par jale lamps ginne se kam pata chalta hai.

### Brute force

Buttons se milne wala har board dekho. 5 by 5 board ke bhi 33 million aise board ho sakte hain.

### Optimal

Board ko `b` by `a` tak fold karo. Ab button poori row ya column flip karta hai. Chhoti side lo aur flipped lines ke saare `2^16` set try karo. Set tay ho to doosri side ki har line azaad hai: uska kharcha jale aur bujhe count me se chhota wala hai. Inhe jodo aur minimum rakho.

## Code likho

Input padho, `fewestLit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toy-lamp-board-strip-buttons-run]]

Time complexity O(R · C + 2^min(a, b) · max(a, b)) hai aur extra space O(R · C + 2^min(a, b)) hai.

Aam galti: line ko sirf tab flip karna jab turant fayda ho. Row aur column saath me fayda de sakte hain jab akela koi na de.

**Do moves ka milkar asar dhoondho, aur bada board chhota ban jaata hai.**
