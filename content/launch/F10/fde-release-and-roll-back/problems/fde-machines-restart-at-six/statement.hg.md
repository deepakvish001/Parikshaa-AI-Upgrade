Shaam chhe baje bank ki line chaar minute band rahi. Metro ki saari 62 ticket machines restart hui, aur baar baar hoti rahi, jab tak bank wapas nahi aaya. Passengers ke abhi daale hue sikke gaye, aur cash ke ticket bhi nahi bik paaye.

Har machine par ek chhota program hai, keeper. Wo pehle ek hi sawaal poochhta tha: "Tum theek ho?" Ab wo do poochhta hai:

- **alive**: kya program khud chal raha hai? Nahi, to keeper use **restart** karta hai.
- **ready**: kya wo abhi ticket bech sakta hai? Nahi, to screen par "please use the next machine" aata hai. Restart kuch nahi hota.

**`health(machine, now, limits)` likho.** Saare time poore seconds mein hain. `machine` mein hai:

- `started`: program kab chalu hua; `set_up`: kya wo apni taiyaari poori kar chuka hai;
- `beat`: uska main loop aakhri baar kab ghooma, ya `null` agar kabhi nahi;
- `leaving`: `true` jab update ne use kaam khatam karke jaane ko kaha ho;
- `links`: doosre systems ka dict, naam se, har ek mein `must` (iske bina bech nahi sakta) aur `ok_at`, yaani us system ne aakhri baar theek jawab kab diya, ya `null` yaani kabhi nahi.

Niyam:

1. Jab tak `set_up` false hai, machine tab tak alive hai jab tak `started` ko zyada se zyada `limits["start"]` second hue hain. Beat abhi maayne nahi rakhti.
2. `set_up` true hone ke baad wo alive hai agar aakhri beat zyada se zyada `limits["beat"]` second purani hai. `beat` ka `null` matlab alive nahi.
3. Link theek hai agar `ok_at` zyada se zyada `limits["link"]` second purana hai.
4. Machine ready hai agar wo alive hai, set up hai, leaving nahi hai, aur **har `must` wala link** theek hai.

Ek dict return karo: `alive`, `ready`, aur `waits_for`, yaani un `must` links ke naam jo theek nahi hain, alphabetical kram mein. `waits_for` hamesha bharo, machine alive na ho tab bhi.
