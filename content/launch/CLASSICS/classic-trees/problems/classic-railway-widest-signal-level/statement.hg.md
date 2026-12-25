Ek railway control room apna track map binary tree ki tarah banata hai. Junction `1` sabse upar hai. Kisi junction ke neeche, ek row niche, left junction aur right junction ho sakte hain. Board par har mumkin jagah ka ek tay slot hai: agar junction apni row ke slot `p` me hai, to uska left junction agli row ke slot `2p` me aur right junction slot `2p + 1` me hota hai.

Kisi row ki **width** uske sabse left junction se sabse right junction tak ke slots ki ginti hai, dono mila kar. Beech ke khaali slots bhi gine jaate hain.

**Saari rows me sabse badi width batao.** Jawab kabhi `2·10^9` se zyada nahi hota, lekin slot numbers khud isse kahin bade ho sakte hain.

Function `widestRow(n, left, right)` likho (Python aur C me: `widest_row`) jo ye width lautaye.
