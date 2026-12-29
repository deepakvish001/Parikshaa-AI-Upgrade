Travel desk par agent model ka jawab likhte likhte dekhta hai. Dheemi shaam ko akshar `�` ban jaate hain, aur kuch words kabhi dikhte hi nahi. Model trip ke kai hisson par ek saath likhta hai, aur network bytes tukdon mein deta hai.

Model **lines** bhejta hai. Har line ek newline byte par khatam hoti hai aur inme se ek hoti hai:

- `{"part": "outward", "text": "Delhi to "}`: ye text part `outward` mein jodo;
- `{"part": "outward", "end": true}`: ye part poora ho gaya;
- khaali line: "main abhi yahin hoon". Iska koi matlab nahi.

Lines UTF-8 mein hain. Network unhe **kahin bhi** kaat deta hai: line ke beech, word ke beech, ya ek akshar ke beech. Akela `₹` teen bytes ka hai, aur wo do tukdon mein aa sakta hai. Ek tukda kai lines bhi la sakta hai, ya ek bhi byte nahi.

**Class `LiveAnswer` likho.**

- `feed(piece)` ko agla tukda `bytes` mein milta hai. Dict return karo: jin parts ki text lines is tukde se **poori** hui, unke liye wo text jo ye lines jodti hain, saath jod kar. Line tab poori hai jab uska newline aa gaya ho. Dikhane ko kuch na ho to `{}` return karo.
- `close()` ek baar bulaya jaata hai, jab connection khatam hota hai. `{"parts": ..., "unfinished": ...}` return karo: har us part ka poora text jiska naam kisi poori line mein aaya, aur un parts ki sorted list jinki `end` line nahi aayi. Bina newline ke jo bacha wo aadhi line hai: use chhod do.
