## Samasya

**Sirf un rows ko rank karo jo question ke saath compare ho sakti hain, unki direction se.**

```text
Input
2
{"question": {"model": "v2", "vec": [3, 4]}, "rows": [{"id": "PEN-014", "model": "v2", "vec": [6, 8]}, {"id": "CYC-002", "model": "v2", "vec": [4, 0]}, {"id": "PON-007", "model": "v1", "vec": [1, 2, 2]}], "k": 2}
{"question": {"model": "v2", "vec": [1, 1]}, "rows": [{"id": "RAT-005", "model": "v2", "vec": null}, {"id": "RAT-003", "model": "v2", "vec": [2, 1]}], "k": 5}

Output
{"hits": [["PEN-014", 1.0], ["CYC-002", 0.6]], "redo": ["PON-007"]}
{"hits": [["RAT-003", 0.9487]], "redo": ["RAT-005"]}
```

PEN-014 question ka vector hi hai, double, isliye cosine 1 hai. CYC-002 ka 0.6 hai. PON-007 purane model ne banaya, wo `redo` mein jaata hai.

## Samasya samjho

- `redo` vendor ke kaam ki list hai, error nahi.
- Sirf zeros wale vector ki koi direction nahi, aur uski length se zero se divide ho jaata.
- Pehle round, phir compare: ek hi direction aakhri digit mein alag aa sakti hai.

> **Note:** Asli tables mein har text ke hazaaron values hote hain, aur ek khaas index har row dekhe bina paas wali dhoondh leta hai. Yahan ke dono niyam wahi rehte hain.

## Hal tak pahuncho

### Example 1: ek table jisme har teesri row purani hai

Question (0, 2) hai. Purani row (0, 5) `redo` mein jaati hai. Nayi row (1, 1) ka 2 / (2 · 1.4142) = 0.7071. Nayi row (90, 10) ka product 20 hai, 2 se bahut zyada, par cosine 0.1104. Kram hai (1, 1), phir (90, 10).

**Kyun ye example?** Ye dono galtiyan ek saath dikhata hai: bada hona paas hona nahi, aur purani row bhi ekdam sahi lag sakti hai.

### Brute force

Har vector ko length 1 ka banao, phir products lo, aur `k` baar sabse achhi row dhoondho. Jawab sahi hai, par har jagah ke liye poori search hoti hai.

### Optimal

Rows ko ek baar dekho. Jis row ka model alag hai, vector nahi hai ya sirf zeros hain, use `redo` mein daalo. Baaki ka rounded cosine rakho. Cosine se ulta aur ID se seedha sort karo, phir `k` par kaato.

## Code likho

Input padho, `nearest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d + n log n) per case hai aur extra space O(n) hai.

Aam galti: Sirf ye dekhna ki dono vectors mein values ki ginti same hai. Code bina error ke chalta hai aur bekaar cheez rank karta hai.

**Do vectors tabhi compare karo jab dono ko ek hi model ne banaya ho.**
