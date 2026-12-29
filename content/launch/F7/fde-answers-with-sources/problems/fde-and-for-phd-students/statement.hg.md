**`stand_alone(talk, gap, named)` likho: student ke chhote follow-up question ko pichhli chat se poora karo.**

Student poochhta hai "What is the fee for re-evaluation?", phir sirf "And for PhD?" University ke search ko bas yahi aakhri words mile aur wo galat rules le aaya.

- `talk`: messages kram se, har ek mein `who` (`"student"` ya `"helper"`), `at` (minute) aur `text`. Aakhri message student ka naya question hai.
- `gap`: kuch minutes ka number.
- `named(text)` diya hua hai. Wo teen lists ka dict lautata hai, har naam ek baar, text ke kram mein:
  - `rule`: jaise `re-evaluation` ya `guest stay`;
  - `group`: students, jaise `phd` ya `first year`;
  - `ask`: kya chahiye, jaise `fee` ya `last date`.

Niyam:

1. **Sirf student ke messages gine jaate hain.**
2. Unme se ek aur agle ke beech `gap` minute se zyada hon, to baad wale se pehle ka sab bhool jao.
3. **Rules**: us sabse naye message ke saare rules jo koi rule bolta hai.
4. **Group**: jo sabse naya message koi group bolta hai, uska aakhri group, chahe tab se rule badal gaya ho.
5. **Ask**: jo sabse naya message koi ask bolta hai, uska aakhri ask, par rules dene wale message se **pehle** ke message se kabhi nahi.

**`{"rules": rules, "group": group, "ask": ask}` return karo**; jo group ya ask pata nahi, wo `None`.

Par agar naya question khud koi rule nahi bolta, aur mile hue rules theek ek nahi hain, to **`{"choose": rules}` return karo**: helper ko wapas poochhna hai. Koi rule pata na ho to list khaali hai.
