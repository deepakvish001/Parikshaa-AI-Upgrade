**Ek class `Breaker` likho jo clinic ke app aur SMS gateway ke beech khadi ho, aur gateway band hone par use call karna rok de.**

Program ek `Breaker(limit, rest, probes)` banata hai aur do methods call karta hai. `now` seconds me samay hai; wo kabhi peeche nahi jaata.

- `allow(now)` har message se pehle poocha jaata hai. Turant mana karne ke liye `False` lautao. Bhejne ke liye ek **token** lautao: koi bhi value jo true maani jaaye, khud `True` ya tumhara chuna hua number.
- `done(now, ok, token)` tab call hota hai jab bheje gaye message ka jawab aata hai. `ok` batata hai ki gateway ne use liya ya nahi, aur `token` wahi value hai jo `allow` ne us message ke liye lautayi thi. Jawab der se aur kisi bhi kram me aa sakte hain.

Breaker teen states me se ek me hota hai aur **closed** se shuru karta hai.

- **Closed:** har message jaata hai. Lagataar `limit` failures ke baad wo open ho jaata hai. Ek success failures ki ginti 0 kar deta hai.
- **Open:** har message mana hota hai. Open hone ke baad `rest` ya zyada seconds beet jaayein, to agla `allow` use half open karta hai aur uska jawab half open ke niyam se milta hai.
- **Half open:** pehle `probes` messages jaate hain aur baaki sab mana hote hain. Jab saare `probes` messages safal ho jaayein, breaker closed ho jaata hai, 0 failures ke saath. Ek bhi failure use phir open karta hai, aur aaram usi pal se naya shuru hota hai.

**Der se aaye jawab ginti me nahi aate.** Jo message state ke aakhri badlaav se pehle gaya tha, uska `done` chhod do. Ye batane ke liye hi token hai.
