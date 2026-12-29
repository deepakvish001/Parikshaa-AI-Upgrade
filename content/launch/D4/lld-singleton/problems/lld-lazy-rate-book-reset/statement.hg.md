**`RateBook` class likho, jiska ek hi object pehle istemal par bane, usse pehle nahi**, aur jise tests bhula kar naya banwa sakein.

Disk padhna dheema hai. `Disk` class di hui hai: `Disk.readAll()` item se rate ka **apna hi map** return karta hai, aur ginta hai ki use padha gaya.

- `RateBook.getInstance()` (static) wahi ek object return karta hai. Abhi koi nahi hai to ek banata hai, aur tabhi `Disk.readAll()` call karta hai, ek baar. Nayi book mein wahi rates hain jo us waqt disk par hain, ho sakta hai ek bhi nahi.
- `RateBook.isMade()` (static) batata hai ki abhi object hai ya nahi. Ye kabhi object nahi banata.
- `RateBook.resetForTests()` (static) object ko bhula deta hai. Kuch padhta nahi, kuch banata nahi; agla `getInstance()` naya banata hai. Object na ho to ye kuch nahi karta.
- `rate(item)` rate return karta hai, ya `0` us item ke liye jo book mein nahi.
- `change(item, rate)` is book mein item ka rate set karta hai, naye item ka bhi.

Banne ke baad book aur disk alag hain: `change` disk ko waisa hi chhodta hai, aur disk par baad ka badlaav book mein nahi dikhta. Kisi ke paas reset se pehle ki book ab bhi ho sakti hai. **Wo purani book apne rates ke saath chalti rehti hai.**

Python mein methods `get_instance`, `is_made`, `reset_for_tests` aur `Disk.read_all` hain. C++ mein `getInstance()` ek `shared_ptr` return karta hai.
