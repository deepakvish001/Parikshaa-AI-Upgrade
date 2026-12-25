## Samasya

**Wo clips gino jin me har layer even minutes tak on rehti hai.**

```text
Input   Output
5 2     6
2 5
4 5
```

Layers minutes 2 se 5 aur 4 se 5 par on hain. Di gayi chhe clips me har layer ka count even hai, jaise minutes 2 se 5 me 4 aur 2.

## Samasya samjho

- Har layer ek bit information hai: ab tak ke lit minutes ki parity.
- Clip restful tab hai jab poori bit picture uske dono cuts par barabar ho.
- Same times wali layers bhi alag bits rehti hain.

> **Note:** Poori pictures compare karna har baar `m` steps leta hai, isliye picture ko ek number me sametna padta hai.

## Hal tak pahuncho

### Example 1: alag ends wali do layers

3 minutes lo, layer A minutes 1 se 2 par aur layer B 2 se 3 par. Minutes 0, 1, 2 aur 3 ke baad (A, B) ki parities likho: (0,0), (1,0), (0,1), (0,0). Sirf pehli aur aakhri barabar hain, to ek hi restful clip hai, minutes 1 se 3.

**Kyun ye example?** Isse dikhta hai ki picture shuru se ab tak ke counts ki hai, is waqt kaun si layer on hai uski nahi.

### Brute force

Har start se clip badhate raho aur odd layers ka set rakho. Limit par ye lagbhag 1.8 billion extensions hain.

### Optimal

Har layer ko random 60-bit code do. Difference array minute `t` par on layers ke codes ka XOR deta hai; inka XOR karte jao to `t` ke baad ki parity picture milti hai. Barabar pictures ka har pair, minute 1 se pehle wali khaali picture samet, ek restful clip hai.

## Code likho

Input padho, `restfulClips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dome-layers-even-light-clips-run]]

Time complexity O(n + m) on average hai aur extra space O(n + m) hai.

Aam galti: layer number ko hi code bana dena. Tab 1 XOR 2 XOR 3 zero hota hai aur teen odd layers ek bhi nahi jaisi dikhti hain.

**Random codes ek bade parity vector ko ek number bana dete hain jise hash kar sakte ho.**
