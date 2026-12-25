Set par do actors hain, A aur B, aur dono ek hi method `cue` use karte hain. Cue abhi taiyaar hota hai aur baad mein bola jaata hai, shayad kisi aur ke haath se.

**Method `cue` likho.** `actor.cue(...first)` ek naya function return karta hai. Jab wo function `second` words ke saath call hota hai, to ek string return karta hai jiske ye hisse single space se jude hain:

- us actor ka **abhi wala** `name` jis par `cue` call hua tha, ya `nobody` agar `cue` bina actor ke call hua tha;
- `x+y:`, jahan `x` batata hai `cue` ko kitne words mile aur `y` batata hai naye function ko abhi kitne mile;
- `first` ke saare words, phir `second` ke saare words.

Naya function kis par call hua, isse farak nahi padta. Ek run se baad ke run ka output nahi badalna chahiye. Program har result print karta hai aur beech mein actor ka naam badal sakta hai.
