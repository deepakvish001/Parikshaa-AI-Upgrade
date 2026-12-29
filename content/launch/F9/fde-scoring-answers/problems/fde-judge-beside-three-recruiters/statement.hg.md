Ek recruitment desk ka AI candidates ke notes likhta hai, roz 400. Teen recruiters un mein se kuch padhte hain aur har ek ko `"pass"` ya `"fail"` dete hain. Ek doosra model, yaani judge, bhi mark deta hai. Desk chalane wali Revathi poochhti hai: "Judge 100 mein se 75 baar mere logon se sehmat hai. Kya ye achha hai? Baaki notes wo akela padh sakta hai?" Ye is par tika hai ki uske log **aapas mein** kitni baar sehmat hote hain.

**`judge_report(notes, margin, least)` likho.** Har note ek dict hai jisme `people`, recruiter ke naam se `"pass"` ya `"fail"` tak ka dict, aur `judge` hai, jo `"pass"`, `"fail"` ya `None` hai. Har koi har note nahi padhta.

**Sirf wo notes lo jin par judge ka mark ho aur kam se kam 2 logon ke marks hon.** In notes se, hamesha sabko ek saath milakar, nikalo:

- `used`: ye kitne notes hain.
- `people`: ek hi note par mark dene wale do logon ka har joda lo. Kitne percent jodon mein dono marks barabar hain?
- `judge`: ek hi note par judge aur ek insaan ka har joda lo. Kitne percent mein dono marks barabar hain?
- `one_word`: jo judge har note par ek hi word bole, dono mein se behtar word ke saath, use kya milta: logon ke marks mein zyada aane wale word ka percent.
- `lenient`: wo notes jahan judge `"pass"` kehta hai aur **aadhe se zyada** log `"fail"` kehte hain. `harsh`: wo notes jahan ulta hai.

Phir `verdict` in mein se pehla hai jo sach ho:

1. `"too few notes"`: `used` `least` se kam hai.
2. `"below people"`: `judge` `people` se `margin` percent points se zyada neeche hai.
3. `"no better than one word"`: `judge` `one_word` se bada nahi hai.
4. `"can stand in"`.

In saat values wala dict return karo. Teeno percent poore numbers hain aur aadha upar jaata hai, par **verdict exact values milata hai**. Agar koi note kaam ka na ho to teeno percent `None` hain.
