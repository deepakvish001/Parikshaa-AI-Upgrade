Model ka streamed jawab bytes ke tukdon se jodo, aur naya text tabhi dikhao jab uski line poori ho jaaye.

Travel desk par agent jawab ko likhte likhte dekhta hai. Dheemi shaam ko akshar `�` ban jaate hain, aur kuch words kabhi dikhte hi nahi.

Model UTF-8 mein **lines** bhejta hai. Har line ek newline byte par khatam hoti hai aur inme se ek hoti hai:

- `{"part": "outward", "text": "Delhi to "}`: ye text part `outward` mein jodo;
- `{"part": "outward", "end": true}`: ye part poora ho gaya;
- khaali line: iska koi matlab nahi.

Network unhe **kahin bhi** kaat deta hai: line ke beech, word ke beech, ya ek akshar ke beech (akela `₹` teen bytes ka hai). Ek tukda kai lines bhi la sakta hai, ya ek bhi byte nahi.

**Class `LiveAnswer` likho.**

- `feed(piece)` ko agla tukda `bytes` mein milta hai. Line tab poori hai jab uska newline aa gaya ho. **Dict return karo**: jin parts ki text lines is tukde se **poori** hui, unke liye wo text jo ye lines jodti hain, saath jod kar, chahe wo khaali (`""`) ho. Koi text line poori na hui ho to `{}` return karo.
- `close()` ek baar bulaya jaata hai, jab connection khatam hota hai. Bina newline ke jo bacha wo aadhi line hai: use chhod do. **`{"parts": ..., "unfinished": ...}` return karo**: har us part ka poora text jiska naam kisi poori line mein aaya, aur un parts ki sorted list jinki `end` line nahi aayi.
