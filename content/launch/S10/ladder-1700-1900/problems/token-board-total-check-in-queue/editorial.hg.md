## Samasya

**Sabse chhota order banao jiske running maximum ka jod `s` ho.**

```text
Input   Output
7 43    1 7 2 3 4 5 6
```

1 7 2 3 4 5 6 ka board 1, 7, 7, 7, 7, 7, 7 dikhata hai, aur inka jod 43 hai, jo maanga gaya total hai.

## Samasya samjho

- `i` passengers ke baad board kabhi `i` se kam nahi dikhata, to sabse chhota total `n(n+1)/2` hai.
- Sabse bada total `n·n` hai, jab token `n` pehle ho.
- Inke beech ka har total ban sakta hai.

> **Note:** Sabse chhota order `1, 2, 3, ...` ko jitna ho sake utna rakhta hai.

## Hal tak pahuncho

### Example 1: teen ki tail

`n = 4` aur `s = 13` lo. Sabse chhota total 10 hai, to 3 extra chahiye. 2 ki tail sirf 1 extra sambhalti hai, 3 ki tail 3. Tail jagah 2 se shuru hai. Poora 3 extra tabhi aata hai jab 4 pehle ho: 1 4 2 3, board 1, 4, 4, 4.

**Kyun ye example?** Jagah 2 par chhota token, jaise 3, sirf 2 extra tak pahunchta hai, to 1 3 2 4 aur 1 3 4 2 fail hain.

### Brute force

Sabse chhote se shuru karke orders try karo. Wo `n!` hain, to sirf bahut chhota `n` chalta hai.

### Optimal

`extra = s - n(n+1)/2` lo. `size` tokens ki tail zyada se zyada `size(size-1)/2` jod sakti hai, jab uska sabse bada pehle ho. Sabse chhoti tail lo jo `extra` tak pahunche, to aage `1, 2, ...` rehta hai. Uska pehla token `x` jagah se `d` upar hai aur `d` jodta hai; uske baad `n` `(size-1)(size-2)/2` aur jod sakta hai. To sabse chhota `d` hai `extra - (size-1)(size-2)/2`. Phir `n` majboori hai, aur bache tokens badhte order me aate hain.

## Code likho

Input padho, `buildQueue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:token-board-total-check-in-que-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `n(n+1)/2` ko 32-bit integer me nikaalna, ya sirf token `n` ko hilana.

**Sabse chhota construction chahiye to aage ko mat chhedo aur sabse chhoti tail me hal karo.**
