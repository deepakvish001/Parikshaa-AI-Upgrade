**`reply(question, desk, floor, need, tries)` likho: model ka jawab tabhi do jab wo saabit ho, warna student ko exam office bhejo.**

University ke helper ki galat date se ek student ka paper chhoot gaya. Model se har baar poochhne ke paise lagte hain.

Ye diye hue hain:

- `desk.search(question)`: passages, sabse achha pehle, `id`, `score` aur `text` wale dicts.
- `desk.ask(question, passages, note)`: model ka jawab. Pata na ho to `None`, warna `answer`, `source` (ek passage ka `id`) aur `quote` wala dict.
- `numbers(text)`: text ke numbers ka set.
- `stands_in(quote, text)`: `True` agar quote ke words text mein ek ke baad ek hain; bina words wale quote ke liye `False`.

Search ek baar karo. `floor` ya usse zyada score wale passages **kaafi achhe** hain. Ek bhi na ho to bina poochhe **`{"office": "nothing found"}` return karo**.

Saare kaafi achhe passages ke saath poochho, unke kram mein. Pehla `note` `""` hai. Phir:

1. `None`: turant **`{"office": "not known"}` return karo**.
2. Warna is kram mein jaancho. Jawab **fail** hota hai `"source"` par agar uska `source` tumhare diye kisi passage ka `id` nahi, `"quote"` par agar quote us passage mein nahi, `"number"` par agar answer mein aisa number hai jo quote mein nahi. Agla `note` yahi word hai.
3. Warna wo **saabit** hai, aur agla `note` `""` hai. Usme pehle saabit jawab wale **wahi numbers** na hon to turant **`{"office": "two answers"}` return karo**. Jaise hi `need` jawab saabit hon, **pehle wale ka `answer` aur `source` return karo**. (`need` 1 hai; dates aur fees ke liye 2 ya zyada.)

Zyada se zyada `tries` baar poochho. Jaise hi bachi hui calls se kaafi saabit jawab nahi aa sakte, aur call mat karo aur **`{"office": "not proved"}` return karo**.
