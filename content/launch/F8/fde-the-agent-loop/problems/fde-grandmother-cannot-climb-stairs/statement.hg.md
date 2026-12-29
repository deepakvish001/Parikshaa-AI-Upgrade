Agent ki lambi chat chhoti karo: purane hisse ki summary banao, par customer ka har message aur har booking code rakho.

Ek parivaar ne tour operator ke agent ko bataya ki dadi seedhiyan nahi chadh sakti. Summary mein ye baat kho gayi, aur agent ne bina lift ke teesri manzil le li.

**`shorten(chat, limit, keep, write_summary)` likho.** Message `{"from": "customer", "model", "tool" or "summary", "text": ...}` hai. Tools ke answers us model message ke theek baad hote hain jisne unhe call kiya. `chat` ko mat badlo.

1. Saare texts ke words gino, spaces par tod kar. Agar wo zyada se zyada `limit` hain, chat jaisi hai waisi return karo.
2. **Recent part** aakhri `keep` messages hain. Wo tool ke answer se shuru nahi ho sakta: tab wo pehle shuru hota hai, us model message se jisne tool call kiya.
3. Usse pehle ke **old part** mein customer ke messages word to word rehte hain. Baaki saare messages, purani summary bhi, ek list mein `write_summary(messages)` ko jaate hain, jo ek text lautata hai. Zyada se zyada ek baar call karo.
4. **Booking code** matlab `A` se `Z` ke do letters, ek `-` aur chaar digits, jaise `HT-4821`, jiske theek pehle ya baad koi letter ya digit na ho. Summarise kiye messages ke jo codes summary mein nahi hain, unke liye summary mein ek space aur `Refs: HT-4821, BT-1001.` jodo, har gayab code ek baar, usi kram mein jisme wo pehli baar aate hain.
5. Agar summarise karne ko kuch nahi hai, ya sirf ek message hai jo khud summary hai, to `write_summary` call kiye bina chat jaisi hai waisi return karo.

**Nayi chat, ek list, return karo:** customer ke purane messages kram se, phir `{"from": "summary", "text": ...}`, phir recent part.
