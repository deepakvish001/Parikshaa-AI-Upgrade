Sarvodaya University ke students ek poora question nahi likhte. Wo likhte hain: "What is the fee for re-evaluation?", aur phir: "And for PhD?" Search ko sirf "And for PhD?" mila aur wo PhD admission ke rules le aaya. Helper ne admission fee bata di.

Search se pehle aakhri message ko pichhli baat-cheet se poora karna hai. Program tumhe `named(text)` deta hai. Wo teen lists wala dict lautata hai, har naam ek baar, us kram mein jisme wo text mein hain:

- `rule`: jin rules ka naam hai, jaise `re-evaluation` ya `guest stay`;
- `group`: jin students ka naam hai, jaise `phd` ya `first year`;
- `ask`: kya chahiye, jaise `fee` ya `last date`.

**`stand_alone(talk, gap, named)` likho.** `talk` messages ki list hai, kram se; har ek mein `who` (`"student"` ya `"helper"`), `at` (minute) aur `text` hai. Aakhri message student ka naya question hai. Ye niyam hain:

1. **Sirf student ke messages gine jaate hain.** Helper ke jawab chalte chalte kai rules ke naam lete hain.
2. Student ke ek ke baad ek aaye do messages ke beech `gap` minute se zyada hon, to baad wale se pehle ka sab bhula diya jaata hai.
3. **Rules** us sabse naye message se aate hain jo koi rule bolta hai; us message ke saare rules gine jaate hain.
4. **Group** us sabse naye message se aata hai jo koi group bolta hai. Rule badalne par bhi wo rehta hai: PhD student PhD student hi rehta hai. Message mein kai hon to aakhri lo.
5. **Ask** us sabse naye message se aata hai jo koi ask bolta hai, par rules dene wale message se **pehle** ke message se kabhi nahi: wo ask kisi aur rule ka tha. Message mein kai hon to aakhri lo.

`{"rules": rules, "group": group, "ask": ask}` return karo; jo group ya ask pata nahi, wo `None`. Par agar naya question khud koi rule nahi bolta, aur mile hue rules theek ek nahi hain, to helper ko wapas poochhna hai: `{"choose": rules}` return karo, aur koi rule pata na ho to khaali list.
