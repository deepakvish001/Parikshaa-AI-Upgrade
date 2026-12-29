Tay karo ki judge model logon ki jagah notes mark kar sakta hai ya nahi, is se ki log **aapas mein** kitni baar sehmat hote hain.

Ek recruitment desk par recruiters AI ke likhe candidate notes mein se kuch ko mark karte hain. Ek doosra model, yaani judge, bhi mark karta hai. Kya baaki notes wo akela padh sakta hai?

**`judge_report(notes, margin, least)` likho.** Har note ek dict hai jisme `people`, recruiter ke naam se `"pass"` ya `"fail"` tak ka dict, aur `judge` hai, jo `"pass"`, `"fail"` ya `None` hai. Har koi har note nahi padhta.

**Sirf wo notes lo jin par judge ka mark ho aur kam se kam 2 logon ke marks hon.** Sabko milakar nikalo:

- `used`: ye kitne notes hain.
- `people`: ek hi note ke do logon ke saare jodon mein se kitne percent mein marks barabar hain.
- `judge`: ek hi note par judge aur ek insaan ke saare jodon mein se kitne percent mein marks barabar hain.
- `one_word`: logon ke marks mein zyada aane wale word ka percent. Hamesha wahi word bolne wale judge ko itna milta hai.
- `lenient`: kitne notes judge pass karta hai jabki **aadhe se zyada** log `"fail"` kehte hain. `harsh`: jahan ulta hai.

`verdict` in mein se pehla hai jo sach ho:

1. `"too few notes"`: `used` `least` se kam hai.
2. `"below people"`: `judge` `people` se `margin` percent points se zyada neeche hai.
3. `"no better than one word"`: `judge` `one_word` se bada nahi hai.
4. `"can stand in"`.

**In saat values wala dict return karo.** Percent poore numbers hain aur aadha upar jaata hai, par **verdict exact values milata hai**. Koi note kaam ka na ho to teeno percent `None` hain.
