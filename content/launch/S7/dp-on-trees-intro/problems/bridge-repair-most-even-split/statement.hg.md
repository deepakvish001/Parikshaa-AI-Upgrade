Tree ki wo edge dhoondho jise hataane par dono hisson ke total sabse kareeb hon.

`n` gaon `n - 1` pul se jude hain, to kisi bhi do gaon ke beech theek ek raasta hai. Gaon `1` ko chhod kar har gaon `i` ek purane gaon `parent[i]` se juda hai; ise hum **pul i** kehte hain. Gaon `i` me `people[i]` log rehte hain.

Pul band karne se gaon do groups me bat-te hain. Dono groups ke logon ka farak **gap** hai.

**Sabse chhote gap wala pul return karo.** Agar kai pulon ka gap yahi ho, to sabse chhota pul number lo.

Function `evenBridge(n, parent, people)` likho (Python aur C me: `even_bridge`) jo pul number aur gap lautaye.
