## Samasya

**Diye total wali red-blue jodiyan gino jab blue scores badhte hain.**

```text
Input     Output
3 4 5     5
2 5 5     3
3 6 3 8   5
2 8
1 4 1
2 11
1 1 3
2 11
```

Shuru me red 2 ki jodi blue 6 se hai aur dono red 5 ki do do blue 3 se, to jawab 5 hai.

## Samasya samjho

- Sirf blue scores badalte hain, aur har change ek player ko chhoota hai.
- Jodi ek red aur ek blue player ki hai, to barabar scores alag alag gine jaate hain.
- Red list 1000 tak hai, blue list 30000 tak.

> **Note:** Kai changes ke baad blue scores 32 bits se aage ja sakte hain.

## Hal tak pahuncho

### Example 1: do sawaalon ke beech ek change

Red 1, 4 hai aur blue 6, 9, 9. t = 10 par red 1 ko do 9 milte hain aur red 4 ko ek 6, to 3. Player 2 ka score 1 badh kar 10 hota hai. Ab wahi sawaal 2 deta hai.

**Kyun ye example?** Ek chhote change ke baad wahi sawaal naya jawab deta hai.

### Brute force

Har sawaal par har jodi try karo: har baar 30 million tak jodiyan, kul 60 billion.

### Optimal

Red score r ke partners wo blue players hain jinka score `t - r` hai. Blue house ke liye `count[score]` rakho. Change purane score ka count ghatata hai aur naye ka badhata hai, constant time me. Sawaal sirf red list par chalta hai. Interviewer aage poochta hai ki dono lists badlein to kya karoge: dono ke counts rakho aur kam players wali par chalo.

## Code likho

Input padho, `pairCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-school-red-blue-pairs-run]]

Time complexity O(m + q · n) hai aur extra space O(m + q) hai.

Aam galti: naya score map me jodna par purana wahin chhod dena.

**Badalti badi taraf ko map me rakho aur chhoti taraf par chalo.**
