Monday ko ek guest helpdesk ka jawab dikhata hai: "Parking is free for all your cars." Ye sach nahi hai. Pichhle hafte kisi ne prompt badla, kisi aur ne wapas badla, aur ab koi nahi bata sakta ki wo jawab kis text ne likha, ya aur kin guests ne yahi waada padha.

**Class `PromptBook` likho.** Ye har prompt ka har version rakhti hai aur yaad rakhti hai ki kaunsa jawab kisse bana.

- `save(name, text)` prompt `name` ke liye text rakhta hai aur uska version number lautata hai: 1, 2, 3 … har naam ke liye alag. Agar is naam ka koi version **theek yahi** text rakhta hai, to wahi number lautao aur kuch naya mat rakho. Save hua text abhi use nahi hota.
- `go_live(name, version)`: ab se ye version use hoga. Ye purana version bhi ho sakta hai.
- `use(answer_id, name)`: ek jawab abhi ban raha hai. Live version ka text lautao, aur yaad rakho ki ye jawab usse bana. Prompt ka koi live version na ho to `None` lautao aur kuch naya yaad mat rakho. Wahi `answer_id` dobara aaye to jawab naye sire se bana: sirf aakhri baar ginti mein hai.
- `source(answer_id)` us jawab ke liye `{"name": …, "version": …}` lautata hai, ya `None` agar tum use nahi jaante.
- `answers(name, version)` un saare jawabon ki ids ki list lautata hai jo is version se bane, kisi bhi kram mein.

`go_live` sirf un versions ke saath bulaya jaata hai jo maujood hain.
