Ek school ne travel desk ko chat message mein trip ke saare bachche bhej diye. Model ne unhe JSON mein likha, par uske jawab ki lambai ki limit hai, aur text bas ruk gaya: `... {"ref": "T31", "name": "Asha`. Desk ne haath se brackets band kiye aur "Asha" ki seat book kar di, bina surname aur bina uski nut allergy ke. Airline ne badlaav ke paise liye.

**`whole_list(model)` likho.** Ye model se poori list leta hai, zaroorat ho to kai calls mein.

`model.ask(have)` ek call hai. `have` un `ref`s ki list hai jo tumhare paas pehle se hain; shuru mein `[]` bhejo. Ye `{"text": ..., "cut": ...}` lautata hai:

- `text` ek JSON object hai jisme `travellers` key hai: objects ki list, har ek ka apna `ref`. Model wo travellers likhta hai jinka `ref` `have` mein nahi hai. List se pehle aur baad mein doosri keys ho sakti hain, aur traveller ke andar bhi objects ho sakte hain. Uske kisi bhi text mein brackets aur quotes ho sakte hain.
- `cut` `False` hai jab text poora hai. `True` ho to text limit par roka gaya, **kisi bhi** akshar par.

Ye karo:

1. Har reply se har wo traveller lo jo **poora** aaya, apne closing bracket tak, jaisa hai waisa. Aadha traveller kabhi mat lo, aur use theek bhi mat karo: model use phir se likhega.
2. Model kabhi aisa traveller dobara likhta hai jo tumhare paas hai. Har `ref` ka pehla wala rakho.
3. Reply kati nahi thi to kaam khatam: list poori hai.
4. Reply kati thi aur **koi naya** traveller nahi laayi, to ruko. Ek aur call wahi text laayegi. List poori nahi hai.
5. Warna phir poocho, un saare `ref`s ke saath jo tumhare paas hain, usi kram mein jisme wo mile.

`{"travellers": [...], "complete": ...}` return karo, travellers usi kram mein jisme wo mile, aur `complete` `True` ya `False`.
