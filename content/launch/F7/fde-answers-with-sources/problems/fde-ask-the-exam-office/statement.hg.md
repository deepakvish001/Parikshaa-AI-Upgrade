Ek student ka paper chhoot gaya kyunki Sarvodaya University ke helper ne bade pyaar se galat date bata di. Tab se vice chancellor ka niyam hai: "Jawab saabit na kar sake to kahe: exam office se poochho. Par sabko office bhi mat bhejo." Model se har baar poochhne ke paise bhi lagte hain.

**`reply(question, desk, floor, need, tries)` likho.** Program tumhe `desk` deta hai:

- `desk.search(question)` passages lautata hai, sabse achha pehle: `id`, `score` aur `text` wale dicts.
- `desk.ask(question, passages, note)` model se poochhta hai. Pata na ho to wo `None` deta hai, warna `answer`, `source` (ek passage ka `id`) aur `quote` wala dict.

aur do helpers: `numbers(text)`, text ke numbers ka set, aur `stands_in(quote, text)`, jo `True` hai agar quote ke words text mein ek ke baad ek hain. Bina words wale quote ke liye wo `False` hai.

Search ek baar karo. Sirf `floor` ya usse zyada score wale passages **kaafi achhe** hain. Ek bhi na ho to `{"office": "nothing found"}` return karo; model se poochha nahi jaata. Warna poochho, hamesha saare kaafi achhe passages ke saath, unke kram mein. Pehla `note` `""` hai. Model ka jawab

- **anjaan** hai agar wo `None` hai: turant `{"office": "not known"}` return karo;
- warna jaancha jaata hai, is kram mein. Wo `"source"` par **fail** hota hai agar uska `source` tumhare diye hue kisi passage ka `id` nahi, `"quote"` par agar quote us passage mein nahi hai, aur `"number"` par agar answer mein aisa number hai jo quote mein nahi. Fail hone ke baad agla `note` yahi word hai;
- warna **saabit** hai. Agla `note` phir `""` hai.

Aam question ka `need` 1 hai. Dates aur fees ke liye wo 2 ya zyada hai: itne saabit jawab chahiye, aur sabme **wahi numbers** hone chahiye. Jaise hi kisi saabit jawab ke numbers pehle saabit jawab se alag hon, `{"office": "two answers"}` return karo. Jaise hi `need` jawab saabit ho jaayein, **pehle** wale ka `answer` aur `source` return karo.

Zyada se zyada `tries` baar poochh sakte ho. Jaise hi bachi hui calls se kaafi saabit jawab nahi aa sakte, bina ek aur call ke ruko aur `{"office": "not proved"}` return karo.
