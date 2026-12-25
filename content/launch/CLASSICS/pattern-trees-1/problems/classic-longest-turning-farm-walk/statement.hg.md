Ek phal ke farm me raaste gate se shuru hote hain aur sirf usse door jaate hain. Har junction par zyada se zyada ek raasta **left** ko aur ek **right** ko jaata hai, to junctions ek binary tree banate hain jiska root gate hai.

Meera **neeche ki taraf** chalna chahti hai aur har kadam par ulti taraf mudna chahti hai: left, right, left, ... ya right, left, right, ... Wo **kisi bhi** junction se shuru kar sakti hai, pehla kadam kisi bhi side le sakti hai, aur jab chahe ruk sakti hai.

**Aisi walk me sabse zyada kitne kadam ho sakte hain?** Do junctions ke beech ka ek raasta ek kadam hai. `longestZigzag(n, left, right)` likho (Python aur C me: `longest_zigzag`): junction `1` gate hai, `left[i]` aur `right[i]` junction `i` ke neeche wale junctions hain, `0` matlab koi nahi. Tree bahut gehra ho sakta hai.
