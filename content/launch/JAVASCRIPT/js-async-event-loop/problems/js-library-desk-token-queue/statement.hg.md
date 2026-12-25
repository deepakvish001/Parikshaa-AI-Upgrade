Library ki help desk ek baar mein ek hi kaam karti hai. Har start program ke baaki callbacks ke beech kahan padta hai, ye matter karta hai.

**`function makeDesk()` likho** jo `{ add(task, urgent) }` de. `task` ek `async` function hai. `add` ek promise deta hai jo task ki tarah settle hota hai: wahi value, ya wahi error.

- Ek baar mein zyada se zyada ek task chalta hai. Task apne call se uske promise ke settle hone tak chalta hai.
- Waiting urgent tasks waiting normal tasks se pehle jaate hain; har kind mein pehle add hua pehle. Chunaav **start karte waqt** karo.
- Desk **idle** tab hai jab kuch na chal raha ho, na wait mein ho, na shuru hone wala ho. Idle desk par `add` task ko `add` ke andar kabhi shuru nahi karta: task us `add` ke queue kiye microtask (`queueMicrotask`) mein shuru hota hai.
- Task settle ho aur doosre wait mein hon to desk aaram karti hai: agla tab lagaye gaye `setTimeout(start, 0)` mein shuru hota hai. Koi wait mein na ho to desk turant idle hai, task ke promise ko result milne se pehle.
- Fail task desk ko nahi rokta.

Function ke aas paas ka program ek script chalata hai: tasks add karta hai, log karta hai, aur microtasks aur timers lagata hai.
