Ek parivaar ne tour operator ke agent ko likha: "My grandmother cannot climb stairs." Saath messages baad agent ne bina lift ke hotel mein teesri manzil le li. Chat ke purane hisse ki jagah summary aa gayi thi, aur usme ye sentence nahi tha. Pehle hotel ka booking code bhi nahi tha, isliye agent use cancel bhi nahi kar saka.

**`shorten(chat, limit, keep, write_summary)` likho** aur nayi chat ek list mein return karo. `chat` ko mat badlo. Message `{"from": "customer", "model", "tool" or "summary", "text": ...}` hai. Tools ke answers us model message ke theek baad hote hain jisne unhe call kiya.

1. Saare texts ke words gino, spaces par tod kar. Agar wo zyada se zyada `limit` hain, chat jaisi hai waisi return karo.
2. **Recent part** aakhri `keep` messages hain. Wo tool ke answer se shuru nahi ho sakta: tab wo pehle shuru hota hai, us model message se jisne tool call kiya.
3. Usse pehle ke **old part** mein customer ke messages word to word rehte hain. Uske baaki saare messages, purani summary bhi, ek list mein `write_summary(messages)` ko jaate hain, jo ek text lautata hai. Wo ek model hai, paise lagte hain: use zyada se zyada ek baar call karo.
4. **Booking code** matlab `A` se `Z` ke do letters, ek `-` aur chaar digits, jaise `HT-4821`, jiske theek pehle ya baad koi letter ya digit na ho. Summarise kiye messages ke jo codes summary ke text mein nahi hain, unke liye text mein ek space aur `Refs: HT-4821, BT-1001.` jodo, har gayab code ek baar, usi kram mein jisme wo pehli baar aate hain.

Nayi chat hai: customer ke purane messages kram se, phir `{"from": "summary", "text": ...}`, phir recent part.

Agar summarise karne ko kuch nahi hai, ya sirf ek message hai jo khud summary hai, to `write_summary` call kiye bina chat jaisi hai waisi return karo.
