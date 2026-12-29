Health insurance company ki chat ne ek member se kaha ki aadhi goli le lo. Company ke doctor hairaan reh gaye: chat cover samjha sakti hai, ilaaj kabhi nahi. Use investment ya doosre insurers ki baat bhi nahi karni hai. Par `dose` shabd ke pehle filter ne "Is the second vaccine dose covered?" ko bhi rok diya, jo ek sahi sawaal hai.

Isliye do lists hain. `blocked` ek dict hai: topic ka naam, aur uske phrases. `allowed` un phrases ki list hai jo theek hain.

**`off_topics(message, blocked, allowed)` likho.** Un blocked topics ke naam return karo jinhe message sach mein chhoota hai, har ek ek baar.

- Message ko **words** mein baanto: word matlab letters aur digits ka lagataar tukda (jaise `str.isalnum` dekhta hai); baaki sab sirf alag karta hai. Bade aur chhote letters ek hi maane jaate hain.
- Words ko **left se right** padho. Har word par **saare** phrases dekho, blocked aur allowed, jo theek yahin se poore words ke saath shuru hote hain, aur **sabse lamba** lo (jisme sabse zyada words hon). Wo blocked ho to uska topic likh lo. Phir **uske aakhri word ke baad** se aage badho. Yahan se koi phrase shuru na ho to agle word par jao.

Yaani allowed list ka "vaccine dose" `dose` word ko nigal jaata hai, aur "doses" ek alag word hai, "dose" nahi.

Phrases chhote letters mein hain, words ke beech ek ek space. Koi phrase dono lists mein ya do topics mein nahi hai. Return kiye naamon ka kram matter nahi karta. Khaali list ka matlab hai ki chat jawab de sakti hai.
