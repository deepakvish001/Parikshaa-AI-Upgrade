## Samasya

**GPT jaise model ke training wale numbers hissa dar hissa gino, uske sizes aur do switch se.**

```text
Input               Output
2                   40 24 80 148 24 40 356
10 6 4 1 2 16 1 0   40 24 160 296 40 0 560
10 6 4 2 1 16 1 1
```

Case 1 mein hisse 40, 24, 80, 148, 24 aur 40 hain, kul 356. Case 2 mein doosri layer teen hisson mein judti hai aur tied output kuch nahi jodta.

## Samasya samjho

- Bias mein har output column ke liye ek number hai, isliye feed-forward ka pehla matrix `hidden` jodta hai aur doosra `d`.
- Norms `2 · layers + 1` hain, `2 · layers` nahi.
- Heads chaudai ko baantte hain; koi number nahi jodte.

> **Note:** Output ko tie karne ka asar chhote models mein sabse zyada hai. 50257 tokens aur chaudai 768 par alag output 38.6 million numbers aur jod deta.

## Hal tak pahuncho

### Example 1: chaudai 2 ka model

vocab 5, ctx 3, d 2, ek layer, hidden 3, bias nahi, tied nahi. Words 10, places 6, attention 4 · 4 = 16, feed-forward 6 + 6 = 12, 2 wale teen norms = 6, output 10. Total 60.

**Kyun ye example?** Har hissa itna chhota hai ki bana kar dekh sakte ho, aur aakhri layer ke baad wala norm saaf dikhta hai.

### Brute force

Har layer ke har array ko shape ke saath likho aur sizes jodo. Ye kisi bhi model ke liye sahi hai aur formula jaanchne ke kaam aata hai.

### Optimal

Saari layers ek jaisi hain, isliye ek gino aur guna karo. `(a, b)` matrix mein `a · b` numbers hain, bias ho to `b` aur. Switch ko formula mein 0 ya 1 ki tarah use karo, aur tied ho to output 0 rakho. Python ke whole numbers har size par exact rehte hain.

## Code likho

Input padho, `count_knobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `hidden` ko `d` ka 4 guna maan lena kyunki kai models aisa karte hain. Gate wali layers ke models doosri chaudai lete hain.

**Pehle shapes; ginti sirf rows guna columns hai.**
