Un mana kiye hue topics ke naam batao jinhe chat message chhoota hai, sahi sawaal roke bina.

Health insurance company ki chat cover samjha sakti hai, par ilaaj, investment ya doosre insurers ki baat kabhi nahi. `dose` shabd ke pehle filter ne "Is the second vaccine dose covered?" ko bhi rok diya, jo ek sahi sawaal hai.

**`off_topics(message, blocked, allowed)` likho.** `blocked` topic ke naam se uske phrases tak ka dict hai. `allowed` un phrases ki list hai jo theek hain.

1. Message ko **words** mein baanto: letters aur digits ke lagataar tukde (jaise `str.isalnum` dekhta hai). Baaki sab sirf alag karta hai. Bade aur chhote letters ek hi maane jaate hain.
2. Words ko **left se right** padho. Har word par **saare** phrases dekho, blocked aur allowed, jo theek yahin se poore words ke saath shuru hote hain, aur **sabse lamba** lo (sabse zyada words).
3. Wo blocked ho to uska topic likh lo. Phir **uske aakhri word ke baad** se aage badho.
4. Yahan se koi phrase shuru na ho to agle word par jao.

Yaani allowed list ka "vaccine dose" `dose` word ko nigal jaata hai, aur "doses" ek alag word hai, "dose" nahi.

Phrases chhote letters mein hain, words ke beech ek ek space. Koi phrase dono lists mein ya do topics mein nahi hai.

**Likhe hue topics ke naam return karo**, har ek ek baar, kisi bhi kram mein. Khaali list ka matlab hai ki chat jawab de sakti hai.
