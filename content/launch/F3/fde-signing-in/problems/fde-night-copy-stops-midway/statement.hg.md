Access token rakho aur use khatam hone se thoda pehle renew karo, taaki lambe kaam ke haath mein kabhi mara hua token na ho.

Har raat ek program saare clients ke ledger copy karta hai. Wo shuru mein ek baar sign in karta hai. Kisi kisi raat aadhe ledger gayab hote hain, kyunki token beech mein khatam ho gaya.

**`TokenBox` class likho.** Program har ledger se pehle `get()` call karta hai; `get()` **aisa token lautata hai jo abhi kaam kare**.

- `TokenBox(signin, clock)` raat ke shuru mein ek baar banta hai. Tab uske paas koi token nahi hota.
- `clock.now()` seconds mein time deta hai.
- `signin.new_token()` sign in karke `{"access_token": "t1", "expires_in": 3600}` lautata hai: token, aur wo kitne second jeeta hai. Is call mein khud kuch second lagte hain.

Niyam:

- Wahi token dete raho jab tak uski kaafi zindagi baaki hai. Sign in tabhi karo jab zaroorat ho.
- Safe rehne ke liye token ki zindagi use laane wali **call se theek pehle ke pal se** gino.
- Thoda pehle renew karo. Margin `60` second hai, par token ki aadhi zindagi se zyada kabhi nahi: `min(60, expires_in // 2)`. Jab bachi hui zindagi **margin ke barabar ya usse kam** ho, tab `get()` phir se sign in karta hai.
- Jo token abhi abhi aaya hai wo waise hi diya jaata hai, chahe sign in slow tha.
