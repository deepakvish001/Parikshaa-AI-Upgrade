Ek health insurance company aisa model use karti hai jo doosri company mein chalta hai. Uske data officer kehte hain: "Member ka phone, email ya PAN hamare ghar se bahar nahi jaayega." Par reply phir bhi kaam ka hona chahiye: "We will call you on 98765 43210."

Isliye tumhara code beech mein khada hai. Wo har detail ki jagah ek **tag** rakhta hai, text bhejta hai, aur reply mein asli values wapas rakh deta hai.

**Class `Desk` likho.** `Desk(model)` ek chat ko shuru se sambhalta hai. `reply(text)` ko member ka agla message milta hai, wo `model.ask(...)` ko **ek baar** call karta hai, aur wo lautata hai jo member ko dikhega.

`find_personal(text)` diya gaya hai. Wo text ki details kram se lautata hai, jo ek doosre par kabhi nahi chadhti, `(start, end, kind)` tuples mein; `text[start:end]` detail hai aur `kind` `"PHONE"`, `"EMAIL"` ya `"PAN"` hai.

**Jaate waqt**

1. Har detail `[PHONE_1]` jaisa tag ban jaati hai. **Wahi detail poori chat mein wahi tag paati hai**, chahe jaise likhi ho: phones ek hain agar unke aakhri das digits barabar hon, emails aur PAN agar fark sirf bade aur chhote letters ka ho.
2. Nayi detail ko 1 se shuru karke wo sabse chhota number milta hai jo uske kind mein khaali ho. Number liya hua hai agar is chat ki kisi detail ke paas hai, ya agar member ne theek wahi tag khud **type** kiya hai, bade ya chhote letters mein, is message mein ya pehle ke kisi mein.

**Wapas aate waqt**

3. Model ke reply mein `find_personal` ko mili har detail `[hidden]` ban jaati hai. Model ne koi detail dekhi hi nahi, isliye wo banayi hui hai ya kisi aur ki hai.
4. Reply mein tag matlab `[`, phir `PHONE`, `EMAIL` ya `PAN`, `_`, digits aur `]`, bade ya chhote letters mein. Is chat ki kisi detail ke paas wo tag ho to detail wapas rakho, **jaise member ne pehli baar likhi thi**. Koi aur tag `[hidden]` ban jaata hai.
