## Samasya

**Kam se kam k letters wale matching tukde, ek hi kram me, sabse badi total lambai ke saath chuno.**

```text
Input     Output
2         6
rsgmwrs
rsqgmrs
```

k = 2 par `rs`, `gm` aur `rs` dono diaries me hain, kul 6.

## Samasya samjho

- Tukda har diary me saath saath wale letters ka hota hai.
- Har tukde me kam se kam `k` letters.
- Tukde dono me kram rakhte hain aur overlap nahi karte.

> **Note:** k = 1 par ye aam longest common list ban jaata hai.

## Hal tak pahuncho

### Example 1: ek ek karke milne wale letters

k = 2, `rxsy` aur `rs` lo. r aur s match karte hain par pehli diary me saath saath nahi. To jawab 0 hai.

**Kyun ye example?** Isse common letters aur common tukdon ka farq dikhta hai.

### Brute force

Har skip aur har barabar tukda bina jawab yaad rakhe try karo. Wahi positions baar baar chalti hain.

### Optimal

`run[i][j]` me `a` ki position i aur `b` ki j par khatam hone wale barabar letters ki ginti rakho. `best[i][j]` un do prefixes ka jawab hai. Ya to kisi ek diary ka aakhri letter chhodo. Ya s size ke tukde par khatam karo, jab s kam se kam k aur run tak ho, `best[i - s][j - s] + s`. 2k ya lamba tukda do sahi tukdon me kat sakta hai, isliye 2k - 1 tak ke size kaafi hain. Kaam n guna m guna k.

## Code likho

Input padho, `longestShared` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trek-diaries-shared-stretches-run]]

Time complexity O(n · m · k) hai aur extra space O(n · m) hai.

Aam galti: sirf theek k letters wale tukde lena.

**Minimum run ho to run ka counter aur kuch sizes try karo.**
