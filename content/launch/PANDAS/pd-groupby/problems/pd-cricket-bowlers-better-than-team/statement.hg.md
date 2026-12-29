**`tight_bowlers(df, B, k)` likho.** Table me har **spell** ki ek row hai: `match`, `team`, `bowler`, `balls`, `runs` (diye runs).

Kuch spells ki **economy** `6 * total runs / total balls` hai; kam behtar hai. Bowler qualify karta hai jab dono sach hon:

- usne kul kam se kam `B` balls daali hon,
- uski economy apni team ki economy se **strictly kam** ho. Team economy team ke **saare** spells se banti hai, is bowler ke aur kam balls wale bowlers ke bhi.

Ek match me bowler ke kai spells ho sakte hain. Do teams me same naam wale alag bowler hain.

Har team ke sabse kam economy wale `k` qualified bowlers rakho; barabar economy par naam badhte order me. Columns `team`, `bowler`, `matches` (bowler ne kitne alag match khele), `balls`, `runs`, `economy` wala DataFrame return karo, order team name, phir economy, phir naam.
