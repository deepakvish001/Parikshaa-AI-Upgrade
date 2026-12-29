Batao ki ticket machine **alive** hai ya nahi, aur bechne ko **ready** hai ya nahi. Ye do alag sawaal hain.

Ek baar bank chaar minute band raha to metro ki saari 62 machines baar baar restart hui. Ab sirf wo machine restart hoti hai jo alive nahi. Jo ready nahi, wo "please use the next machine" dikhati hai.

**`health(machine, now, limits)` likho.** Saare time poore seconds mein hain. `machine` mein hai:

- `started`: program kab chalu hua;
- `set_up`: kya wo apni taiyaari poori kar chuka hai;
- `beat`: uska main loop aakhri baar kab ghooma, ya `null` yaani kabhi nahi;
- `leaving`: `true` jab update ne use kaam khatam karke jaane ko kaha ho;
- `links`: doosre systems, naam se, har ek mein `must` (iske bina bech nahi sakta) aur `ok_at`, uska aakhri theek jawab kab aaya, ya `null` yaani kabhi nahi.

Niyam:

1. Jab tak `set_up` false hai, machine alive hai agar `started` ko zyada se zyada `limits["start"]` second hue hain. Beat abhi maayne nahi rakhti.
2. `set_up` true hone ke baad wo alive hai agar aakhri beat zyada se zyada `limits["beat"]` second purani hai. `null` matlab alive nahi.
3. Link theek hai agar `ok_at` zyada se zyada `limits["link"]` second purana hai.
4. Machine ready hai agar wo alive hai, set up hai, leaving nahi hai, aur **har `must` wala link** theek hai.

**Ek dict return karo**: `alive`, `ready`, aur `waits_for`, un `must` links ke naam jo theek nahi hain, alphabetical kram mein. `waits_for` hamesha bharo, machine alive na ho tab bhi.
