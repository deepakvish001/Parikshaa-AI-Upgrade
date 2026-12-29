**`RuleBook` likho: wo `age > 17 and max ( days , 3 ) < limit` jaise rules padhti hai, doosron ke jode hue helpers jaanti hai, aur batati hai ki rule kis word par galat hai.**

Teen types diye hue hain:

- `Helper`: `inputs()` batata hai wo kitni values leta hai, `answer(values)` unki list ke liye ek number deta hai.
- `Rule`: `value(variables)` naam se poore number tak ke map ke saath rule ka jawab nikalta hai.
- `RuleError(place, reason)`: throw karne wala exception. Rule ke pehle word ki place `1` hai.

`RuleBook()` likho jisme `addHelper(name, helper)` ho, jahan wahi naam dobara aane par helper badal jaata hai, aur `read(text)`, jo ek `Rule` return karta hai. Har book ke apne helpers hain. **Rule unhi helpers ko rakhta hai jinke saath wo padha gaya tha.**

**Language.** Sab words ke beech ek space hai. Rule numbers, variables, `helper ( rule , rule )` aur `( rule )` se banta hai, jo sabse mazboot se sabse dheele tak inse judte hain: `+ -`, phir `< > =`, phir `and`, phir `or`. Ek level wale left se right liye jaate hain. Jis naam ke baad `(` ho wo helper hai, baaki har naam variable. Helper bina value ke bhi ho sakta hai: `tick ( )`.

**Values.** Sab values poore numbers hain. `< > =`, `and` aur `or` `1` ya `0` dete hain; `and` aur `or` ke liye `0` ka matlab "no" hai aur baaki har number ka "yes". Left side pehle nikalti hai, aur helper ki values left se right. **`and` apni right side nahi nikalta jab left "no" ho, `or` jab left "yes" ho.**

**Errors.** `read` left se right jaata hai aur pehli galat cheez par ruk jaata hai:

- `unexpected`: ye word yahan nahi aa sakta. Text jaldi khatam ho jaaye to place aakhri word se ek aage hai.
- `helper`: book mein is naam ka helper nahi hai. Ye naam par hi pata chalta hai.
- `inputs`: values ki ginti galat hai. Ye band karne wale `)` par pata chalta hai, par place helper ke naam ki hai.

`value` naam ki place ke saath `variable` throw karta hai, jab use aisa variable chahiye jo map mein nahi hai.

Python mein method ka naam `add_helper` hai.
