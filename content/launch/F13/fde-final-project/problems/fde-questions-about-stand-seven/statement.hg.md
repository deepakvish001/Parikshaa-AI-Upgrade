Cycle stands wali company ka 7 mein se step 4. Stands ke clerk din bhar Meenal ko phone karte hain: hamara permit kab tak valid hai, light na hone par fine kitna hai, hum kitni cycles rakh sakte hain? Ab model jawab dega, par ek galat number ka matlab fine hai. Isliye jawab apne sources ke saath hi jaata hai, aur tabhi jab tumhara code unhe check kar le.

Step 1 se 3 starter mein ready hain; program unse sheet aur master list ko board par pehle hi la chuka hai. **`answer(question, passages, model)` likho.**

`passages` ek list hai: `{"id", "text"}`. Pehle sheher ke rules (`R1`, `R2`, ...), phir har card ki ek line, jiski `id` stand hai: `Stand S-007, Lake Gate: permit CP-114 valid till 2027-03-31, 24 cycles, 30 allowed, open.` `topics(text)` ready hai: text ke kaam ke words ka set, jismein `stand 7`, `S-7` aur `S-007` sab `s007` ban jaate hain. Yaani `topics("Is stand 7 open?")` hai `{"s007", "open"}`.

1. **Chuno** wo passages jinka question naam leta hai ya jinse koi word milta hai. Passage ka *naam liya gaya* tab maana jaata hai jab uski `id` ke `topics` aur question ke `topics` mein koi word common ho. Naam wale pehle, phir jinke text ke zyada words question se milte hain, phir `passages` ka kram. Pehle 3 rakho. Ek bhi na ho to status `"no source"` return karo aur model ko call mat karo.
2. **Poochho** `model.ask(question, picked, None)`. `picked` step 1 ke passages ki list hai. Reply hai `{"text": ..., "sources": [...]}`.
3. Reply **check** karo. Jo problem pehle fit ho wahi maani jaati hai:
   - `"empty"`: text khaali hai ya sources nahi hain;
   - `"source"`: koi source kisi chune hue passage ki `id` nahi hai;
   - `"number"`: reply ke text ka koi number **uske apne sources** ke kisi text mein nahi hai. Number yaani lagataar digits, aur `007` wahi number hai jo `7`.
4. Problem ho to **ek baar** aur poochho: `model.ask(question, picked, problem)`, aur dobara check karo.

`{"status", "text", "sources"}` return karo:

- achchhi reply: `"ok"`, reply ke text aur sources ke saath;
- do kharab replies: `"ask a person"`, `None` aur saare chune hue passages ki `id`, apne kram mein;
- kuch nahi chuna gaya: `"no source"`, `None` aur `[]`.
