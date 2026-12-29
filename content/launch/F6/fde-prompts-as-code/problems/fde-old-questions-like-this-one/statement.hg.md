Wo purane sawaal chuno jo guest ke sawaal se sabse zyada milte hain, model ke liye examples ke roop mein.

Mangal Banquets ki Meena ne sainkdon guests ko achhe jawab diye hain, aur model ko uska andaaz seekhna hai. Ab tak har prompt mein wahi teen examples the: lift ke sawaal ko mithai ke examples milte the.

**`pick(question, library, k, per_kind)` likho.** `library` purane sawaalon ki list hai, dicts jinme `id`, `day` (bada matlab naya), `kind` (jaise `food`) aur `text` hain. `words(text)` diya hua hai: ye un shabdon ka **set** lautata hai jo ginti mein hain, chhote letters mein, "the" aur "is" jaise chhote shabdon ke bina.

Do texts ki **samaanta** hai: dono mein maujood shabdon ki ginti, bhaag dono ke mila kar alag alag shabdon ki ginti. Ek bhi shabd common na ho to ye 0 hai.

Library mein sabse zyada samaanta se sabse kam ki taraf chalo. Samaanta barabar ho to bada `day` pehle, phir chhota `id`. Purana sawaal le lo, siwaay jab

- uski samaanta 0 hai; ya
- tumhare **liye hue** kisi sawaal ke shabdon ka set theek wahi hai; ya
- uske kind ke `per_kind` sawaal tum le chuke ho.

`k` ho jaayein to ruk jao.

**Unki ids sabse kam se sabse zyada samaanta ke kram mein return karo**, yaani jis kram mein liye uska ulta: model aakhir mein padhi baat par zyada jhukta hai.
