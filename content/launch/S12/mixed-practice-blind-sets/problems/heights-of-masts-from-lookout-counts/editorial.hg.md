## Samasya

**Visibility counts se mast ki heights banao, aur sabse ooncha mast jitna ho sake neeche rakho.**

```text
Input       Output
5           1 1 2 1 2
2 1 2 1 0
```

Counts 2 1 2 1 0 majboor karte hain ki mast 3, left wali boats se mast 4 aur 5 ko chhupaye, aur height 2 zaroori hai.

## Samasya samjho

- `v[i]` boat `i` ke right me dikhne wale mast ginta hai.
- Mast apne peeche wale un mast ko chhupata hai jo us se oonche nahi.
- Kisi report agli boat ki report se zyada se zyada 1 badi ho sakti hai, aur sirf aakhri 0 hoti hai.

> **Note:** Counts heights ka kram tay karte hain, khud heights nahi. Isliye hum unhe sabse neeche chun sakte hain.

## Hal tak pahuncho

### Example 1: girte hue mast

Reports 3 2 1 0 lo. Koi mast doosre ko nahi chhupata, kyunki left jaate hue har count ek badhta hai. To heights left se right badhni chahiye: chautha mast teesre se ooncha, jo doosre se ooncha. Mast 1 azaad hai. Jawab 1 1 2 3 hai.

**Kyun ye example?** Isse dikhta hai ki lamba dher heights ko ek-ek karke uthne par majboor karta hai.

### Brute force

Saari height lists aazmao, jo n ki power n hai aur kuch boats ke baad bekaar.

### Optimal

Right se left chalo aur dikhne wale mast ka dher rakho, sabse paas wala upar. Upar se neeche heights badhti hain. Mast i jodne ke baad dher ka size boat i-1 ka v hai, to popped ki ginti pata hai. Popped mast, mast i se oonche nahi ho sakte. Popped mast ke neeche bacha mast us se strictly ooncha hona chahiye. Har mast ko sabse neechi allowed height do, aur neeche wale ko pop ke waqt uthao, jab popped height final hoti hai. Ant me bache hue bhi isi tarah pop karo.

## Code likho

Input padho, `mastHeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heights-of-masts-from-lookout-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: neeche wale mast ko naye mast ke aate hi uthana. Naya mast baad me bhi badh sakta hai.

**Jab counts ek stack batate hain, to wo har pop bhi batate hain, aur phir har height nikal aati hai.**
