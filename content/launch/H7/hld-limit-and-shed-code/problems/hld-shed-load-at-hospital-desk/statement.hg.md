**Ek class `Desk` likho, hospital ke busy server ke aage ki queue: usme thodi hi requests ki jagah hai, aur full hone par wo sabse kam zaroori request ko drop kar deti hai.**

Har request ka level 1 se 5 tak hota hai. **1 sabse zaroori hai** (ambulance ko bed chahiye), 5 sabse kam (koi purani report download kar raha hai).

Program ek `Desk(size, patience)` banata hai. `now` seconds me samay hai; wo kabhi peeche nahi jaata. Program ye methods call karta hai:

- `add(now, name, level)`: nayi request aati hai. Queue full hone se jo request drop hui uska naam lautao, ya koi drop na ho to `None`.
- `take(now)`: server khaali hai. Jo request use ab karni chahiye use nikaalo aur uska naam lautao, ya queue khaali ho to `None`.

**Bahut purani.** Koi hamesha intezaar nahi karta. Jis request ne `patience` seconds se **zyada** intezaar kiya, wo jaa chuki hai. Dono methods pehle aisi saari requests chupchaap hataate hain: wo lautayi nahi jaatin aur jagah nahi leti. Jisne theek `patience` seconds intezaar kiya, wo abhi hai.

**Full.** Iske baad queue me `size` se kam requests hon, to nayi request andar aa jaati hai aur kuch drop nahi hota. `size` requests hon, to un requests **aur nayi request** ko saath dekho, aur theek 1 ko drop karo:

- jiska level sabse kam zaroori hai, yaani number sabse bada;
- barabar walon me wo jo **sabse baad me** aayi. Isliye queue me usse kam zaroori koi na ho, to nayi request khud drop hoti hai.

**Agli.** `take` sabse zaroori request lautata hai; barabar walon me wo jo **sabse pehle** aayi.

Ek hi `now` wali requests calls ke kram me aati hain. Har naam ek hi baar aata hai.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `add` aur `take` Java aur JavaScript me `null` lautate hain. C++ me dono `optional<string>` lautate hain, aur `None` ki jagah `nullopt` hai.
