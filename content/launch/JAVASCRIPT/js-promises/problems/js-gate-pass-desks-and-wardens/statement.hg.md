Gate pass ki request hostel office mein tables ki line par chalti hai. Uske saath points hain, shuru mein `start`. Har table ya to **desk** hai ya **warden**.

**Function `runDesks(start, stages)` likho.** Har stage `{kind, run}` hai; `run` number return kar sakta hai, promise return kar sakta hai, ya throw kar sakta hai.

- Jab tak request theek hai, `"desk"` stage points ke saath chalti hai aur uska result naye points hain. Warden skip hote hain.
- Jab koi stage throw kare ya uska promise reject ho, to request mushkil mein hai. Ab desk skip hote hain, jab tak koi `"warden"` stage **error** ke saath na chale. Warden return kare to request us result ke saath phir theek hai. Warden throw kare to mushkil naye error ke saath jaari rehti hai.

Ek promise return karo jo aakhri points ke saath fulfil ho, ya aakhri error ke saath reject ho.
