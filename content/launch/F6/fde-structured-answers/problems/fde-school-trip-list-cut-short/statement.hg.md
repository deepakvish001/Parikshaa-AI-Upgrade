Model se travellers ki poori list lo, jabki uski replies lambai ki limit par kat jaati hain; zaroorat ho to kai calls mein.

Ek school ne travel desk ko trip ke saare bachche bheje. Model ka text bas ruk gaya: `... {"ref": "T31", "name": "Asha`. Desk ne haath se brackets band kiye aur "Asha" ki booking kar di, bina surname aur bina uski nut allergy ke.

**`whole_list(model)` likho.** `model.ask(have)` ek call hai. `have` un `ref`s ki list hai jo tumhare paas pehle se hain; shuru mein `[]` bhejo. Ye `{"text": ..., "cut": ...}` lautata hai:

- `text` ek JSON object hai jisme `travellers` key hai: objects ki list, har ek ka apna `ref`. Model wo travellers likhta hai jinka `ref` `have` mein nahi hai. List se pehle aur baad mein doosri keys ho sakti hain, aur traveller ke andar bhi objects. Uske kisi bhi text mein brackets aur quotes ho sakte hain.
- `cut` `True` hai jab text limit par roka gaya, **kisi bhi** akshar par, aur `False` jab text poora hai.

Har reply ke baad:

1. Har wo traveller lo jo **poora** aaya, apne closing bracket tak, jaisa hai waisa. Aadha traveller na lo na theek karo: model use phir se likhega.
2. Model kabhi koi traveller dohraata hai. Har `ref` ka pehla wala rakho.
3. Reply kati nahi thi to ruko: list poori hai.
4. Reply kati thi aur **koi naya** traveller nahi laayi, to ruko: list poori nahi hai.
5. Warna phir poocho, un saare `ref`s ke saath jo tumhare paas hain, usi kram mein jisme wo mile.

**`{"travellers": [...], "complete": ...}` return karo**: travellers usi kram mein jisme wo mile, aur `True` ya `False`.
