## Samasya

**Aisa attention function theek karo jo har head ki queries aur keys ko barabar lamba banaye.**

```text
Input                  Output
1                      1.238406 15.000000
1 2 2 2 1 0.010
2.00 5.00
3.00 4.00 0.00 0.00
3.00 4.00 1.00 0.00
-4.00 3.00 0.00 1.00
1.00 10.00
3.00 20.00
```

Head 0 mein query aur key 0 ek hi disha mein hain, isliye unka score poora scale hai, 2. Head 1 mein query ka hissa zero hai, isliye dono keys barabar hain.

## Samasya samjho

- Lambai 1 wala hissa zyada se zyada `g[h]` score de sakta hai.
- `eps` se chhota hissa `eps` se divide hota hai aur chhota hi rehta hai.
- Values kabhi normalise nahi hoti.

> **Note:** Scores seekhe hue scale ke paar nahi ja sakte, isliye training queries ko bada karke unhe uda nahi sakti. Isi wajah se formula mein `s` ka root nahi chahiye.

## Hal tak pahuncho

### Example 1: ek head, do keys

Query (6, 8) ki lambai 10 hai aur wo (0.6, 0.8) banti hai. Key (0, 2) banti hai (0, 1), score 0.8. Key (5, 0) banti hai (1, 0), score 0.6. Scale 10 ho to scores 8 aur 6 hain, weights 0.8808 aur 0.1192.

**Kyun ye example?** Kachche products 16 aur 30 hain, isliye lambai hataaye bina doosri key jeet jaati.

### Brute force

Har case ke liye haath se shapes aur lambai print karo. Seedhe loops bhi sahi jawab dete hain, par 400 queries, 400 keys aur 8 heads par 12.8 lakh scores bante hain.

### Optimal

Do galtiyan hain. Starter kaatne se pehle poori row ko uski lambai se divide karta hai, isliye har head ka hissa 1 se chhota hai aur uske scores scale tak nahi pahunchte. Aur wo lambai se tab bhi divide karta hai jab wo 0 ho. Pehle heads mein kaato, phir aakhri axis par lambai lo, aur lambai aur `eps` mein se bade se divide karo.

## Code likho

Input padho, `even_attention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m * H * (s + p)) hai aur extra space O(n * m * H) hai.

Aam galti: `nan` rokne ke liye chhota number jodna aur baaki chhod dena. Pehli shikayat ab bhi wahin hai, bas chup hai.

**Usi ko normalise karo jo dot product dekhta hai, yaani ek head ka hissa.**
