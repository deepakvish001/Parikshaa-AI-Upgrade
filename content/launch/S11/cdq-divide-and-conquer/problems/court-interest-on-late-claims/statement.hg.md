District court ke record room me money claims ka ek register hai. Usme `q` entries ek ke baad ek aati hain. Do tarah ki:

- `1 d c w`: ek claim register hota hai. Uska paisa day `d` par due hua tha, wo court number `c` ka hai, aur day `d` ke baad har poore din par `w` rupaye interest kamata hai. Claims aksar der se register pahunchte hain, isliye `d` kisi bhi kram me ho sakta hai.
- `2 D L R`: clerk poochta hai ki **is entry se pehle register hue** un saare claims ka, jinka court number `L` se `R` ke beech hai (dono shaamil), day `D` tak kul interest kitna hai.

Jis claim me `d ≤ D` hai, usne day `D` tak `w × (D − d)` rupaye kamaye. Jisme `d > D` hai, usne kuch nahi kamaya.

**Doosri tarah ke har sawaal ka jawab do.** Function `interestDue(entries)` likho (Python aur C me: `interest_due`) jo jawab kram se lautaye.
