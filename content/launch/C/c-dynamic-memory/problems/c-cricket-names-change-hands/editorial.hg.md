## Samasya

**Kaunse functions name cards ko do dheron ke beech bina naam copy kiye le jaate hain?**

```text
Input    Output
6        moved
1 ravi   ravi anu 2
1 anu    moved
2        anu - 2
6        held 0
3
6
```

Doosra card pitch side jaata hai, to report mein bench par `ravi` aur doosre dher par `anu` hai. Wapas laane par bhi do name blocks hi hain.

## Samasya samjho

- `moved` tabhi aata hai jab wahi block pahunche.
- Hataya card free hota hai; move hua card nahi.
- Swap se badalta hai ki kaunsa dher kaunsa hai, koi card nahi.

> **Note:** move ke baad purane slot mein pointer value padi rehti hai, par wo `n` ke bahar hai aur use nahi karni.

## Hal tak pahuncho

### Example 1: ek card, do dher

Bench par `om` push karo. Move: pitch side ko pointer milta hai aur bench par 0 cards. Swap: bench ke paas card phir aa gaya. Report: `om - 1`. Shuru se ek hi block.

**Kyun ye example?** card ne ek bhi copy ke bina do baar dher badla.

### Brute force

Cards ko ek ek karke doosre dheron se le jaana order sahi rakhta hai par har swap mein saare cards chalte hain; 50000 cards aur 50000 swaps arbon steps hain.

### Optimal

Move matlab naye list mein ek pointer likhna aur ek counter ghatana. Swap teen fields badalta hai, jo poora struct assign karne se ho jaata hai. Block tabhi free karo jab card hate ya ant mein.

## Code likho

Input padho, `move_top` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: naam copy karke purana free karna: text sahi hai par block alag hai, aur `main` `copied` bolta hai.

**Move karna matlab pointer saunp dena aur use bhool jaana.**
