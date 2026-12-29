**`Saga` aur `Patient` classes likho**, jo ek order ko uske steps se le jaati hain aur ek step fail hone par ho chuke steps wapas leti hain.

`Step` interface diya hua hai:

- `name()`: step ka naam. Do steps ka naam ek hi ho sakta hai.
- `act()`: step karne ki koshish. `true` matlab ho gaya, `false` matlab kuch nahi hua.
- `undo()`: ho chuke step ko wapas lene ki koshish. `true` matlab wapas ho gaya, `false` matlab fail hua aur phir koshish ho sakti hai.

`Patient(step, tries)` bhi ek step hai, doosre step ke bahar lipta hua, usi naam ke saath. Uska `act()` andar wale `act()` ko tab tak call karta hai jab tak koi `true` na de, zyada se zyada `tries` baar, aur batata hai ki koshish safal hui ya nahi. Uska `undo()` andar wale `undo()` ke saath yahi karta hai.

`Saga()` state `new` se shuru hota hai:

- `add(step)` step ko ant mein jodta hai aur `true` return karta hai. State `new` na ho to `false` return hota hai aur kuch nahi badalta.
- `run()` steps kram mein karta hai. Sab ho jaayein to state `done` hoti hai. Koi step fail ho to baad wale nahi hote, aur usse pehle ho chuke steps ek ek baar undo hote hain, aakhri wala pehle. Fail hua step undo nahi hota. **Jo undo fail ho, wo baaki ko nahi rokta.** Tab state `undone` hoti hai, ya `stuck` jab kam se kam ek undo fail hua. `run()` state return karta hai. State `new` na ho to wo sirf state return karta hai.
- `cancel()`: state `done` mein saare steps isi tarah undo karta hai, uske baad wahi do states, aur `true` return karta hai. Kisi aur state mein `false` return karta hai aur kuch nahi karta.
- `retry()`: state `stuck` mein har atke hue step ka undo ek baar aur karta hai, `stuck()` ke kram mein. Koi na bache to state `undone` hoti hai. Kitne ab bhi atke hain wo return karta hai, kisi aur state mein `0`.
- `state()` state return karta hai.
- `failedAt()` us step ka naam return karta hai jiska `act()` `run()` mein fail hua, ya `""`.
- `stuck()` ek nayi list return karta hai, un steps ke naam jo ab bhi atke hain: unke undo ki koshish hui par ab tak safal nahi. Naam us kram mein hain jisme koshish hui. Program mili hui list ko khaali kar deta hai.

Python mein method ka naam `failed_at` hai.
