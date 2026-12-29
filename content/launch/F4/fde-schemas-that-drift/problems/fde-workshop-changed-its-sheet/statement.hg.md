Ek jewellery banane wali company ko roz shaam apne chaalees karkhanon se product sheet milti hai. Pichhle mahine ek karkhane ne columns badal diye aur kisi ko bataya nahi. Do din tak stock page par ring ka size weight ki jagah dikhta raha. Ab maalik chahta hai ki har sheet load hone se **pehle** ek chhota note mile.

**`compare_columns(before, now)` likho.** Dono columns ki list hain, sheet ke kram mein, aur har column ek dict hai jisme `name` aur `type` hai. `before` wo aakhri sheet hai jo theek load hui thi, `now` aaj ki sheet hai.

Log headings haath se type karte hain. Isliye pehle har naam saaf karo: chhote letters, siron par space nahi, aur jahan kai spaces hon wahan ek. `" Net  Wt"` aur `"net wt"` ek hi column hai. Jawab mein saaf naam hi do.

Ek dict return karo jisme chaar lists hon:

- `new`: jo naam `now` mein hain par `before` mein nahi, aaj ke kram mein.
- `lost`: jo naam `before` mein hain par `now` mein nahi, purane kram mein.
- `changed`: `[name, old type, new type]`, un columns ke liye jo dono mein hain par type alag hai, purane kram mein.
- `twice`: jo naam `now` mein ek se zyada baar hain, har naam ek baar, jis kram mein wo pehli baar aaye.

Jo column sirf apni jagah se hata hai, wo badlaav nahi hai. Type `empty` ka matlab hai ki us din heading thi par koi value nahi thi. Isse type ka pata nahi chalta, isliye `empty` se ya usme badlaav nahi batana hai. Agar koi naam `now` mein do baar hai, to uska pehla column gina jaata hai.
