School ke annual day par certificates register mein admission ke order mein hain: register number `1` sabse purana, `n` sabse naya. Principal students ko alphabetical order mein bulate hain. Register ek pakka record hai, isliye **uski rows na hilani hain na badalni**.

**`void make_order(const char *order[], char reg[][12], int n)` likho.** `reg[i]` register number `i + 1` ka naam hai. `order[0]` se `order[n - 1]` tak `reg` ki rows ke pointers bharo (har row theek ek baar), bulane ke order mein:
- `strcmp` se jo naam pehle aata hai wo pehle bulaya jaata hai;
- naam barabar hon to naya admission (bada register number) pehle.

Program har pointer se register number nikaal kar print karta hai.
