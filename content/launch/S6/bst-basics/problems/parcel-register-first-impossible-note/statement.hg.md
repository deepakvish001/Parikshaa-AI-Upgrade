**Note ke us pehle number ki position batao jo usse pehle ke numbers ke baad kisi bhi search tree se nahi aa sakta.** Poora note mumkin ho to jawab `0` hai.

- Tree me saare numbers alag hain, chhote left me aur bade right me. Tree tumhe nahi dikhta.
- Parcel `t` ki search upar se shuru hoti hai, number padhti hai, `t` ki taraf chhote ya bade side jaati hai, phir padhti hai, aur **`t` padhte hi ruk jaati hai**.
- Note me `m` numbers hain jo kehte hain ki ek aisi search me isi order me padhe gaye. Search `t` mile bina jaldi bhi ruk sakti hai.

`firstBad(m, seen, t)` likho (Python aur C me: `first_bad`) jo ye position lautaye.
