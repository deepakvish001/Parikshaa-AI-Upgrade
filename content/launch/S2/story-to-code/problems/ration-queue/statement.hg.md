Jaipur ke paas ek gaon me ration ki dukaan par **ek hi counter** hai. Dukaandaar Mohan Lal ek samay me ek parivaar ke liye gehun, chawal aur cheeni tolte hain, aur har parivaar theek `s` minute leta hai.

Dukaan me ek token machine hai. Jab koi aata hai, machine uske aane ka time chhaapti hai: machine chalu hone ke baad se kitne minute hue. Log aane ke kram me ek line me khade hote hain, aur times kabhi neeche nahi jaate.

Counter aise chalta hai:

- counter **ek samay me ek insaan** ko serve karta hai, line ke kram me;
- insaan tabhi shuru ho sakta hai jab wo **aa chuka ho** aur counter **khaali** ho;
- agar counter khaali hai aur koi wahan nahi hai, to wo agle insaan ke aane tak **intezaar** karta hai (khaali baitha rehta hai);
- jo insaan time `x` par shuru karta hai wo counter se time `x + s` par jaata hai.

Ek insaan ka **intezaar** wo samay hai jo wo line me khada rehta hai jab tak Mohan Lal uska kaam shuru na karein. Wo `finish − arrival − s` hai.

**Har insaan ke liye wo time print karo jab wo counter se jaata hai. Phir kisi ka bhi sabse lamba intezaar print karo.**

Do functions likho:

- `finishTimes(arrive, s)` ko aane ke times ka array aur `s` milta hai, aur ye ek naya array lautata hai jisme har insaan ka finish time line ke kram me ho;
- `longestWait(arrive, finish, s)` sabse lamba intezaar lautata hai.

Baaki program input padhta hai, finish times ek line me single spaces ke saath print karta hai, aur agli line me sabse lamba intezaar.

Agar kisi ko kabhi intezaar nahi karna pada, to sabse lamba intezaar 0 hai. Jo log ek hi minute par aate hain unhe input ke kram me serve kiya jaata hai. Times bade ho sakte hain: `5 · 10^4` log jo har ek `10^9` minute lete hain, `5 · 10^13` ke paas khatam karte hain, jo 32-bit `int` me nahi aata.
