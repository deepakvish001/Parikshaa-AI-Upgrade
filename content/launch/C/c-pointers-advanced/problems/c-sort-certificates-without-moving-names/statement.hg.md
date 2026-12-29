**`void make_order(const char *order[], char reg[][12], int n)` likho.** `reg[i]` register ki row `i + 1` ka naam hai, aur rows admission ke order mein hain (number `n` sabse naya). **Rows na hilani hain na badalni.**

`order[0]` se `order[n - 1]` tak `reg` ki rows ke pointers bharo (har row theek ek baar), bulane ke order mein:
- `strcmp` se jo naam pehle aata hai wo pehle bulaya jaata hai;
- naam barabar hon to naya admission (bada register number) pehle.

Program har pointer se register number nikaal kar print karta hai.
