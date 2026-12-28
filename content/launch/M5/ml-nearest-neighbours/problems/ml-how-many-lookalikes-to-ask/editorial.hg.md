## Samasya

**Har `k` ke liye gino ki baaki paudhe kitne paudhon ka naam galat batate hain, aur sabse kam galti wala `k` chuno.**

```text
Input     Output
1         1 0.200000
5 1 2 3   1 1 3
1 0
2 0
4 1
9 1
11 1
```

`k = 1` aur `k = 2` mein ek ek galti hai, `k = 3` mein teen, isliye sabse chhota achha `k` 1 hai aur hissa 1/5.

## Samasya samjho

- Jis paudhe ki jaanch hai wo kabhi vote nahi karta.
- Yahan teen tarah ke tie hain, aur har ek ka apna rule hai.
- `K` zyada se zyada `n - 1` ho sakta hai; tab baaki sab vote karte hain.

> **Note:** Chune hue `k` ka error thoda zyada achha dikhta hai, kyunki inhi paudhon ne use chuna. Sahi andaaza un paudhon se milta hai jo isme shaamil nahi the.

## Hal tak pahuncho

### Example 1: ek paudhe ke teen vote

Kism 1 ke ek paudhe ke padosi kram se kism 0, 1, 1 ke hain. Running votes (1, 0), (1, 1), (1, 2) hain. `k` = 1, 2, 3 ke guess 0, 0, 1 hain, isliye pehle do mein galti hai aur teesra sahi hai.

**Kyun ye example?** Ek hi kram har `k` ka jawab deta hai, aur `k = 2` ka barabar vote apna rule dikhata hai.

### Brute force

Har `k` ke liye dobara ginne mein lagbhag n·n·K steps lagte hain: 1500 paudhon par 3 billion, sorting alag.

### Optimal

Ek matrix product squared distances deta hai. Diagonal par maximum se badi value rakho aur stable sort lo, taaki barabar distances row ke kram mein rahein. `(n, K, C)` shape ke one-hot votes aur `K` ke saath running sum mein saari vote tables hain. `argmax` pehli sabse badi value leta hai, yaani sabse chhoti kism.

## Code likho

Input padho, `best_crowd` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 log n + n K C) hai aur extra space O(n K C) hai.

Aam galti: Har kram ki pehli jagah chhod dena. Judwa hon to pehli jagah doosra paudha ho sakta hai, aur tab jaanch wala paudha khud par vote karta hai.

**Kram ek baar lagao, phir har naya padosi sirf ek vote jode.**
