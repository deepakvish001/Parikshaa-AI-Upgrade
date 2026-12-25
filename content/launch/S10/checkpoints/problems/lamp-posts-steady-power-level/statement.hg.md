Raat ko airfield par fog utar raha hai. `n` lamp posts hain. Post `i` ka power balance `b[i]` hai: positive matlab uski battery me extra power hai, negative matlab uske lamp ko battery se zyada chahiye.

`m` cables hain. Cable `j` posts `u` aur `v` ko jodti hai aur uski rating `w` hai. Control tower ek level `x` set karta hai, aur `w ≤ x` wali **har** cable on ho jaati hai. On cables se seedhe ya doosre posts ke through jude posts ek **group** banate hain aur power share karte hain. Group **lit** hai agar uske balances ka sum `0` ya zyada hai.

Dhyan do ki bada level power maangne wale posts bhi jod sakta hai, to lit group dobara lit na rahe.

Tumhe `q` alag sawaal `a c` milte hain. **Har ek ke liye wo sabse chhota level `x ≥ 0` batao jis par posts `a` aur `c` ek hi group me hon aur wo group lit ho, ya `-1` agar aisa koi level nahi.**

Function `firstLevels(b, cables, asks)` likho (Python aur C me: `first_levels`) jo `q` jawab kram me lautaye.
