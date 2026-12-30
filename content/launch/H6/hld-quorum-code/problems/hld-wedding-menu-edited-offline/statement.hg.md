**Shaadi ke menu ki main dish parivaar ke `p` phones par rakhi hai. Aise ek phone ke liye class `Phone` likho; 2 log ek doosre ko bataye bina edit karein, tab bhi koi edit na khoye.**

Phones ke number 0 se shuru hote hain. Har phone bina network ke bhi edit ho sakta hai aur kabhi kabhi apna haal doosron ko bhejta hai. Messages der se, dobara, ya kabhi nahi aa sakte.

Ek **version** pair `(dish, counts)` hai. `counts` me `p` poore numbers ki list hai: jagah `i` ka number batata hai ki is version me phone `i` ke kitne edits shaamil hain. Ek phone ke paas ek saath kai versions ho sakte hain.

- Version A, version B se **purana** hai agar A ke `counts` ki koi jagah B ki usi jagah se badi nahi, aur kam se kam ek jagah chhoti hai.
- Saari jagah barabar hon, to A aur B ek hi version hain.
- Warna wo **alag alag** bane: kisi ko doosre ka pata nahi tha.

Program `Phone(me, p)` banata hai, jahan `me` phone ka apna number hai. Shuru me uske paas koi version nahi. Ye likho:

- `edit(dish)`: kisi ne is phone ke saare versions dekhe aur `dish` chuni. Ek naya version sab rakhe hue versions ki jagah leta hai. Uske `counts` ki har jagah par rakhe hue versions me us jagah ka sabse bada number aata hai, ya 0 agar koi version nahi tha. Phir jagah `me` me 1 jodo.
- `receive(versions)`: ek message se aayi versions ki list, shayad isi phone ka purana message. Unhe rakhe hue versions ke saath milao. Har wo version rakho jo kisi doosre se purana nahi, aur ek hi version ko sirf ek baar.
- `held()`: rakhe hue versions ki list lautao, kisi bhi kram me.

Do versions ki `dish` same ho par `counts` alag, to wo alag versions hain. Koi purana na ho to dono rakho.

**Java, C++ aur JavaScript me.**

- Java: ek version ek `Version` hai: `version.dish()` aur `version.counts()`, jo ek `List<Integer>` hai. Naya `new Version(dish, counts)` se banao. `receive` ko ek `List<Version>` milti hai, aur `held` bhi wahi lautata hai.
- C++: ek version ek `Version` hai jisme `dish` aur `counts` hain; counts yahan ek `vector<int>` hai. `receive` ko ek `vector<Version>` milta hai, aur `held` bhi wahi lautata hai.
- JavaScript: ek version ek object `{ dish, counts }` hai, array nahi.
