Mangal Banquets ki Meena ne sainkdon guests ko khud jawab diye hain, aur uske jawab achhe hain. Model ko unme se kuch dekh kar uska andaaz seekhna hai. Ab tak prompt mein sabke liye wahi teen examples the, aur lift ke sawaal ko mithai ke teen examples milte the. Tumhe aise examples chahiye jo guest ke sawaal **jaise** hon.

**`pick(question, library, k, per_kind)` likho.** `library` purane sawaalon ki list hai, har ek dict hai `id`, `day` (ek number, bada matlab naya), `kind` (jaise `food`) aur `text` ke saath. `words(text)` diya hua hai: ye un shabdon ka **set** lautata hai jo ginti mein hain, chhote letters mein, "the" aur "is" jaise chhote shabdon ke bina.

Do texts ki **samaanta** hai: dono mein maujood shabdon ki ginti, bhaag dono ke mila kar alag alag shabdon ki ginti. Ek bhi shabd common na ho to ye 0 hai.

Library mein sabse zyada samaanta se sabse kam ki taraf chalo. Samaanta barabar ho to naya pehle (bada `day`), phir chhota `id`. Purana sawaal le lo, siwaay jab

- uski samaanta 0 hai; ya
- tumhare **liye hue** kisi sawaal ke shabdon ka set theek wahi hai: wo kuch naya nahi sikhayega; ya
- uske kind ke `per_kind` sawaal tum le chuke ho: sirf ek kind ho to model har baat ka jawab usi tarah deta hai.

`k` ho jaayein to ruk jao. Unki ids **sabse kam se sabse zyada samaanta** ke kram mein lautao, yaani jis kram mein liye uska ulta: model aakhir mein padhi baat par zyada jhukta hai, isliye sabse achha example guest ke sawaal ke sabse paas hota hai.
