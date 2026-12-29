Aisi class banao jo har prompt ka har version rakhe aur yaad rakhe ki kaunsa jawab kis version se bana.

Ek guest helpdesk ka jawab dikhata hai: "Parking is free for all your cars." Ye sach nahi hai. Prompt badla aur wapas badla gaya, aur koi nahi bata sakta ki wo jawab kis text ne likha.

**Class `PromptBook` likho.**

- `save(name, text)` prompt `name` ke liye text rakhta hai aur uska version number lautata hai: 1, 2, 3 … har naam ke liye alag. Is naam ka koi version **theek yahi** text rakhta hai, to wahi number lautao aur kuch naya mat rakho. Save hua text abhi use nahi hota.
- `go_live(name, version)`: ab se ye version use hoga. Ye purana bhi ho sakta hai, aur hamesha maujood hota hai.
- `use(answer_id, name)`: ek jawab abhi ban raha hai. Live version ka text lautao, aur yaad rakho ki jawab usse bana. Live version na ho to `None` lautao aur kuch naya yaad mat rakho. Wahi `answer_id` dobara aaye to sirf aakhri baar ginti mein hai.
- `source(answer_id)` us jawab ke liye `{"name": …, "version": …}` lautata hai, ya `None` agar tum use nahi jaante.
- `answers(name, version)` un saare jawabon ki ids ki list lautata hai jo is version se bane, kisi bhi kram mein.
