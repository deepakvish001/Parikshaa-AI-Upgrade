**`pack(questions, files, limit)` likho: kai clients ke sawaalon ko model ke liye packs mein baanto, har pack mein ek hi client.**

Paise bachane ke liye law firm kai sawaal ek saath bhejti hai. Ek client ke jawab mein doosre ke papers quote ho gaye: dono ne `annexure-1.pdf` naam ki file bheji thi.

- `files` `{"client", "name", "words"}` ki list hai; `words` file ki lambai hai. `client` `null` (`None`) ho to file firm ki apni hai aur har client ke liye use ho sakti hai. Alag maalikon ki files ka ek hi naam ho sakta hai; ek maalik ki do files ka kabhi nahi.
- `questions`, jis kram mein aaye, `{"client", "id", "files"}` ki list hai. `files` un files ke naam hain jo use chahiye. Do clients dono ka question 1 ho sakta hai.

Niyam:

1. **Kaunsi file:** client ki apni us naam ki file, ya wo na ho to firm ki. Dono na hon to sawaal ko `"not found"` ke saath mana karo, **tab bhi jab kisi aur client ke paas aisi file ho**.
2. **Pack ki lambai** uski files ke `words` ka jod hai, har file **ek baar** gini jaati hai. Wo `limit` se upar nahi honi chahiye. Jo sawaal akela hi `limit` se lamba ho, use `"too long"` ke saath mana karo.
3. Sawaal kram se lo. Har ek ko uske **client ke sabse naye pack** mein daalo agar pack `limit` ke andar rehta hai; warna is client ke liye naya pack shuru karo. Purane packs dobara nahi dekhe jaate. Beech mein doosre clients ke packs shuru ho chuke ho sakte hain.

**`{"packs": [...], "refused": [...]}` return karo:**

- pack hai `{"client", "questions", "files", "words"}`: uske questions ki IDs kram se, uski files ke naam sorted, aur uski lambai. Packs us kram mein hain jisme shuru hue;
- `refused` ki entry `{"client", "id", "why"}` hai, sawaalon ke kram mein.
