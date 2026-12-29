**Function `runDesks(start, stages)` likho.** Request ke saath points hain, shuru mein `start`. Har stage `{kind, run}` hai, jahan `kind` **desk** ya **warden** hai; `run` number return kar sakta hai, promise return kar sakta hai, ya throw kar sakta hai.

- Jab tak request theek hai, `"desk"` stage points ke saath chalti hai aur uska result naye points hain. Warden skip hote hain.
- Jab koi stage throw kare ya uska promise reject ho, to request mushkil mein hai. Ab desk skip hote hain, jab tak koi `"warden"` stage **error** ke saath na chale. Warden return kare to request us result ke saath phir theek hai. Warden throw kare to mushkil naye error ke saath jaari rehti hai.

Ek promise return karo jo aakhri points ke saath fulfil ho, ya aakhri error ke saath reject ho.
