Ek cricket league har **spell** ki ek row rakhti hai: `match`, `team`, `bowler`, `balls`, `runs` (us spell mein diye runs). Ek match mein bowler ke kai spells ho sakte hain. Do teams mein same naam ke bowler ho sakte hain; wo alag bowler hain.

Kuch spells ki **economy** hoti hai `6 * total runs / total balls`. Kam behtar hai.

**`tight_bowlers(df, B, k)` likho.** Bowler qualify karta hai jab dono baatein sach hon:

- usne kul kam se kam `B` balls daali hon,
- uski economy apni team ki economy se **strictly kam** ho. Team economy team ke **saare** spells se banti hai, is bowler ke aur kam balls wale bowlers ke bhi.

Har team ke sabse kam economy wale `k` qualified bowlers rakho; barabar economy par naam badhte order mein. Columns `team`, `bowler`, `matches` (bowler ne kitne alag match khele), `balls`, `runs`, `economy` wala DataFrame return karo, order team name, phir economy, phir naam.
