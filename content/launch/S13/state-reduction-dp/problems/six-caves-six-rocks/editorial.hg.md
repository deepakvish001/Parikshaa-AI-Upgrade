## Samasya

**Chhe alag kinds ki chhe gufaaon ka sabse keemti raasta nikaalo.**

```text
Input           Output
7 7             25
1 2 3 4 5 6 1
5 4 3 2 6 1 9
1 2
2 3
3 4
4 5
5 6
6 7
7 2
```

Gufa 1 aur 7 ka kind ek hi hai aur dono gufa 2 tak jaati hain. Gufa 7 ki value 9 hai, gufa 1 ki sirf 5. To tour 7 se shuru hota hai aur 25 jodta hai.

## Samasya samjho

- Chhe alag kinds ka matlab chhe alag gufaayein bhi hai.
- Tour kisi bhi end se chal sakte hain.
- Koi tour na bane to `-1` print hota hai.

> **Note:** Gufaaon ka kram tunnels se tay hota hai, to har kind ki best gufa seedhe nahi le sakte.

## Hal tak pahuncho

### Example 1: dono taraf ek keemti gufa

Maano beech wali tunnel `u` aur `v` ko jodti hai. `u` ka best half kind 5 ki 100 wali gufa par khatam hota hai, aur `v` ka best half kind 5 ki 90 wali par. Dono me se ek hi reh sakta hai, to doosri side ko apna agla half chahiye.

**Kyun ye example?** Har side ka sirf best half kaafi nahi hai, aur dikhta hai ki use kya rokta hai: ek kind.

### Brute force

Jab ek gufa me hazaaron tunnels hain, to chhe gufaaon ke saare raaste chalna namumkin hai.

### Optimal

Tour ko `b, a, u, v, c, d` likho jisme beech ki tunnel `u-v` hai. `b` ke liye `a` ke kind ke alawa sirf `u, v, c, d` ke kinds mana hain. To har `a` ke liye alag kinds ke best paanch pados kaafi hain. `u` par half `(a, b)` ke liye sirf `v, c, d` ke kinds mana hain. Halves ko best se worst tak dekho. Maano kind `x` chaar rakhe hue halves me chaar alag saathiyon ke saath hai. Agar `x` wala baad ka half fit hota hai, to teen mana kinds chaaron saathiyon ko nahi rok sakte, to ek rakha hua half fit hota hai aur kam se kam utna achha hai. Baad wala chhod do. To har kind zyada se zyada chaar halves me hai, teen kinds 12 tak rokte hain, aur hum 13 par rukte hain. Har tunnel par zyada se zyada 13 · 13 pairs dekho.

## Code likho

Input padho, `bestTour` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:six-caves-six-rocks-run]]

Time complexity O((n + m) log n), with a constant of about 13 · 13 checks for a tunnel hai aur extra space O(n + m) hai.

Aam galti: kind ki limit ke bina 13 best halves rakhna.

**Gino ki doosri side kya mana kar sakti hai, aur lambi list mutthi bhar reh jaati hai.**
