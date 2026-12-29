**`Wiring` ko aise badlo ki wo app ke parts sahi kram mein banaye, chahe wo kisi bhi kram mein jode gaye hon.**

Editor wali class parts ko usi kram mein banati hai jisme wo jode gaye. Ye tabhi chalta hai jab kisi ne unhe haath se sort kiya ho.

Do interfaces diye hue hain. `Part` ke paas `label()` aur `close()` hain. `Maker` ke paas `make(parts)` hai, jo `parts` se ek naya `Part` bana kar deta hai.

`Wiring()` likho:

- `add(name, needs, maker)` yaad rakhta hai ki `name` part kaise banta hai. `needs` naamon ki list hai, kuch shayad abhi jode na gaye hon. True deta hai. `name` pehle joda ja chuka ho to false deta hai aur kuch nahi badalta. Program apni `needs` list baad mein badal sakta hai; uska koi asar nahi hona chahiye.
- `get(name)` part deta hai. **Har naam zyada se zyada ek baar banta hai**, aur tabhi jab koi use maange ya use uski zaroorat ho. Needs par unke kram mein chalo, aur har ek ko, uski saari needs ke saath, agle se pehle poora karo. Phir `make` ko `needs` ke kram mein parts do.
- Kuch galat ho to `get` **kuch bhi nahi banata** aur ek text ke saath exception throw karta hai. Upar wali chaal mein jo gadbad pehle mile wahi gini jaati hai:
  - `missing x`: naam `x` kabhi joda nahi gaya (wo maanga hua naam khud bhi ho sakta hai).
  - `circle a b a`: chaal aise naam par aati hai jo abhi apni needs ka intezaar kar raha hai. Uske pehle visit se doosre visit tak ke naam do, beech mein ek space.
- `closeAll()` har bane hue part par `close()` call karta hai, jo aakhir mein bana wo pehle, aur parts ko bhool jaata hai. Banane ka tareeka yaad rehta hai, isliye baad ka `get` naye banata hai.

Do `Wiring` objects kuch nahi baantte. Ek part tak kai raaste ho sakte hain, isliye jis part ke theek hone ka pata hai us par dobara mat chalo.

Exception Python mein `ValueError`, Java mein `IllegalArgumentException`, C++ mein `invalid_argument` aur JavaScript mein `Error` hai. Python mein method ka naam `close_all` hai.
