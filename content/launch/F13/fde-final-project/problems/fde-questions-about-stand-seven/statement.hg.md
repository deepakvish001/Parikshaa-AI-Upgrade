Clerk ke question ka jawab model se do, par tabhi jab tumhara code uske sources aur numbers check kar le. **`answer(question, passages, model)` likho.**

Ye 7 me se step 4 hai. Stands ke clerk permit, fine aur cycles ke baare me poochhte hain, aur ek galat number ka matlab fine hai. Step 1 se 3 starter me ready hain aur board bhar chuke hain.

`passages` ek list hai: `{"id", "text"}`. Pehle sheher ke rules (`R1`, `R2`, ...), phir har card ki ek line, jiski `id` stand hai: `Stand S-007, Lake Gate: permit CP-114 valid till 2027-03-31, 24 cycles, 30 allowed, open.`

`topics(text)` ready hai: text ke kaam ke words ka set, jisme `stand 7`, `S-7` aur `S-007` sab `s007` ban jaate hain. Yaani `topics("Is stand 7 open?")` hai `{"s007", "open"}`.

1. **Chuno** wo passages jinka question naam leta hai ya jinse koi word milta hai. Passage ka *naam liya gaya* tab maana jaata hai jab uski `id` ke `topics` aur question ke `topics` me koi word common ho. Naam wale pehle, phir jinke text ke zyada words question se milte hain, phir `passages` ka kram. Pehle 3 rakho. Ek bhi na ho to status `"no source"` return karo aur model ko call mat karo.
2. **Poochho** `model.ask(question, picked, None)`. `picked` step 1 ke passages ki list hai. Reply hai `{"text": ..., "sources": [...]}`.
3. Reply **check** karo. Jo problem pehle fit ho wahi maani jaati hai:
   - `"empty"`: text khaali hai ya sources nahi hain;
   - `"source"`: koi source kisi chune hue passage ki `id` nahi hai;
   - `"number"`: reply ke text ka koi number **uske apne sources** ke kisi text me nahi hai. Number yaani lagataar digits, aur `007` wahi number hai jo `7`.
4. Problem ho to **ek baar** aur poochho: `model.ask(question, picked, problem)`, aur dobara check karo.

`{"status", "text", "sources"}` **return karo**:

- achchhi reply: `"ok"`, reply ke text aur sources ke saath;
- do kharab replies: `"ask a person"`, `None` aur saare chune hue passages ki `id`, apne kram me;
- kuch nahi chuna gaya: `"no source"`, `None` aur `[]`.
