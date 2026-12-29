Raat ko firm un sawaalon ke jawab deti hai jo clients ne portal par chhode. Paise bachane ke liye kai sawaal ek saath, ek **pack** mein, model ko jaate hain. Kal raat ek sugar mill ke jawab mein ek hotel ke bank papers quote ho gaye. Dono clients ne `annexure-1.pdf` naam ki file bheji thi.

**`pack(questions, files, limit)` likho.** `{"packs": [...], "refused": [...]}` return karo.

- `files` `{"client", "name", "words"}` ki list hai; `words` file ki lambai hai. `client` `null` (`None`) ho to file firm ki apni hai (court ke rules, forms) aur har client ke liye use ho sakti hai. Do clients ki files ka ek hi naam ho sakta hai, client aur firm ka bhi. Kisi ek maalik ki do files ka ek naam nahi hota.
- `questions`, jis kram mein aaye, `{"client", "id", "files"}` ki list hai. `id` client ka apna number hai, isliye do clients dono ka question 1 ho sakta hai. `files` un files ke naam hain jo use chahiye.

**Kaunsi file ka matlab hai:** client ki apni us naam ki file, ya wo na ho to firm ki. Dono na hon to sawaal ko `"not found"` wajah ke saath mana karo, **tab bhi jab kisi aur client ke paas aisi file ho**. Kisi aur ke yahan wo naam hai, ye kisi ko batane ki baat nahi.

**Ek pack mein sirf ek client hota hai.** Uski lambai uski files ke `words` ka jod hai, har file **ek baar** gini jaati hai, chahe kitne bhi sawaalon ko chahiye. Wo `limit` se upar nahi honi chahiye. Agar koi sawaal akela hi `limit` se lamba ho, to use `"too long"` ke saath mana karo.

Sawaal kram se lo. Har ek ko uske **client ke sabse naye pack** mein daalo agar pack `limit` ke andar rehta hai; warna is client ke liye naya pack shuru karo. Purane packs dobara nahi dekhe jaate. Beech mein doosre clients ke packs shuru ho chuke ho sakte hain.

Pack hai `{"client", "questions", "files", "words"}`: uske questions ki IDs kram se, uski files ke naam sorted, aur uski lambai. Packs us kram mein hain jisme shuru hue. `refused` ki entry `{"client", "id", "why"}` hai, sawaalon ke kram mein.
