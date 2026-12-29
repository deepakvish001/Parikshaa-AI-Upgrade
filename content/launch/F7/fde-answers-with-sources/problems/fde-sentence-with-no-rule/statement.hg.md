Helper ne ek student ko likha: "Guests may stay overnight [2]." Source 2 kehta hai ki guests raat ko **nahi** ruk sakte. Mark asli tha, aur lagbhag saare shabd wahan the. Ab warden chahte hain ki jawab jaane se pehle har sentence uske apne sources se milaya jaaye. Jo fail ho wo hata diya jaata hai.

Program jawab ko tumhare liye sentences mein kaat-ta hai, aur `facts(text)` deta hai. Wo ek dict lautata hai:

- `words`: uske words ka set, `the` ya `is` jaise chhote words ke bina;
- `numbers`: uske numbers ka set, text ki tarah; `1,500` yahan `"1500"` hai;
- `no`: `True` agar usme `not`, `no`, `never`, `cannot` ya `without` hai;
- `points`: `True` agar wo `It`, `This`, `That`, `These` ya `They` se shuru hota hai.

**`keep_supported(sentences, sources, need, facts)` likho.** Har sentence ek dict hai: `text` aur `marks`, yaani source numbers ki list. `sources` texts ki list hai; source 1 pehla hai.

1. **Kaunse marks.** Models aksar do sentences ke peeche ek hi mark lagate hain. Jis sentence ke `marks` khaali hain, wo us **agle** sentence ke marks leta hai jiske paas kuch hain. Jis number ka source nahi, use chhod do.
2. **Sahara.** Ek source sentence ko sahara deta hai agar teeno baatein sach hon: usme sentence ka **har** number hai; usme sentence ke kam se kam `need` percent words hain; aur uska `no` wahi hai. Do sources jinme aadha aadha ho, mil kar sahara nahi dete.
3. Sentence **hat jaata** hai agar uska koi source sahara nahi deta. Wo tab bhi hat-ta hai jab wo `points` kare aur theek uske pehle wala sentence hat gaya ho: kisi ko pata nahi chalega ki "It" kya hai.

`{"kept": kept, "dropped": dropped}` return karo. `kept` mein har bache hue sentence ka dict hai, kram se: uska `text`, aur `marks` mein sirf wo numbers jo sahara dete hain, har ek ek baar, usi kram mein jisme wo the. `dropped` mein hataye gaye sentences ki jagah hai, 0 se gini hui.
