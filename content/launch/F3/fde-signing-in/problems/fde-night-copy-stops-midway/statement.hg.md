Har raat ek program saare clients ke ledger accounting firm ki apni disk par copy karta hai. Wo shuru mein ek baar sign in karta hai aur ek token paata hai. Kisi kisi raat Tenzin ko aadhe ledger gayab milte hain: token aadhi raat mein khatam ho gaya, aur kisi ne naya nahi maanga.

**`TokenBox` class likho.** Program har ledger se pehle `get()` call karta hai, aur `get()` aisa token lautata hai jo abhi kaam kare.

- `TokenBox(signin, clock)` raat ke shuru mein ek baar banta hai. Tab uske paas koi token nahi hota.
- `clock.now()` seconds mein time deta hai.
- `signin.new_token()` sign in karta hai. Ye `{"access_token": "t1", "expires_in": 3600}` lautata hai: token, aur wo kitne second jeeta hai. Is call mein khud kuch second lagte hain.

Niyam:

- Token ko rakho aur wahi dete raho, jab tak uski kaafi zindagi baaki hai. Sign in tabhi karo jab zaroorat ho.
- Koi nahi batata ki token call ke kis pal bana. Safe rehne ke liye uski zindagi **call se theek pehle ke pal se** gino.
- Thoda pehle renew karo. Margin `60` second hai, par token ki aadhi zindagi se zyada kabhi nahi: `min(60, expires_in // 2)`. Jab bachi hui zindagi **margin ke barabar ya usse kam** ho, tab `get()` phir se sign in karta hai.
- Jo token abhi abhi aaya hai wo waise hi diya jaata hai, chahe sign in slow tha.

Class ke aas paas ka program raat chalata hai aur print karta hai ki har ledger ko kaunsa token mila aur tumne kab sign in kiya.
