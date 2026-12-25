## Samasya

**Do posts ke liye wo pehla cable level nikalo jis par wo aise group me hon jiska sum negative na ho.**

```text
Input     Output
3 2 3     4
2 -1 -5   0
1 2 4     -1
2 3 9
1 2
1 1
2 3
```

Sample 1 me posts 1 aur 2 level 4 par lit hain. Post 3 level 9 par judta hai, tab tak sum negative ho jaata hai.

## Samasya samjho

- Ek rating wali saari cables ek hi pal me on hoti hain.
- Lit rehna pakka nahi: bada group dobara dark ho sakta hai.
- Isliye levels par binary search kaam nahi karta.

> **Note:** Saare levels ke groups milkar ek forest banate hain. Wo sirf lagbhag 2n hain, to sabko ek baar check kar sakte hain.

## Hal tak pahuncho

### Example 1: ek hi rating par helper aur drain

Posts 0, 5 aur -9, aur cables 1-2 aur 2-3 dono rating 7 ki. Ek ek karke jodo to {1, 2} sum 5 wala group dikhta hai, par wo kabhi banta hi nahi: level 7 par teeno saath judte hain, sum -4, aur level 0 par posts 1 aur 2 alag hain. To sawaal `1 2` ka jawab -1 hai.

**Kyun ye example?** Ye dikhata hai ki ek rating ke andar ka merge kyun nahi ginna.

### Brute force

Har sawaal ke liye har level par group ghoomo. Ye lagbhag q guna m guna n steps hai, 20000 par bahut zyada.

### Optimal

Cables sort karo aur disjoint set se jodo, har asli merge par rating aur sum wala naya node banao. Node poora group hai agar uska parent nahi ya parent ki rating badi hai. Root se neeche aate hue har node parent ka jawab leta hai, aur agar wo poora aur lit hai to apni rating rakhta hai, kyunki neeche wala node matlab chhota level. Do posts theek apne lowest common ancestor se upar wale groups share karte hain, to wahan rakha jawab hi result hai. Binary lifting wo ancestor nikalta hai.

## Code likho

Input padho, `firstLevels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamp-posts-steady-power-level-run]]

Time complexity O((n + m + q) log n + m log m) hai aur extra space O(n log n) hai.

Aam galti: posts ke pehli baar milne wala level lautana aur upar na dekhna, ya aadhi on hui rating ginna.

**Levels ko tree banao, phir sawaal root tak ke ek path ka ban jaata hai.**
