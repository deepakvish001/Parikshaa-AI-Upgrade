**"Hash map hamesha O(1) hai."** Sirf average me, aur sirf tab jab keys fail jaayein. Worst case har operation O(n) hai. g++ ke default hash ke saath test ye worst case la sakta hai, jaise udaharan 1 ne naapa: 1000 lookups ke liye 85500000 compares.

**"`reserve` anti-hash tests theek kar deta hai."** Nahi karta. Ye bas bucket count jaldi chun leta hai. Plain hash ke saath wo count ab bhi ek jaana-pehchaana prime hai, aur test ab bhi uske multiples use kar sakta hai. `reserve` speed ke liye hai; `SafeHash` safety ke liye.

**"Ek fixed random constant kaafi hai."** Agar tumhara hash `mix(x + 12345)` hai, to tumhara code padhne wala koi bhi (jaise open hack phase me) takraane wali keys nikaal sakta hai. Program shuru hone par seed clock se padho.

**"Mera Java code chhote tests par pass hua, to counts par `==` theek hai."** Chhote tests me chhote counts hote hain, sab −128 se 127 ke cache ke andar. Bug tabhi dikhta hai jab 2 barabar counts 128 tak pahunchte hain. 2 `Integer` ya `Long` objects ko kabhi `==` se compare mat karo. `Long` ka bhi −128 se 127 ka wahi cache hai.

**"`x * 100 + y` achhi key hai."** Sirf tab jab y hamesha 100 se neeche ho aur x · 100 + y type me aa jaaye. W chunne se pehle sabse bada y aur sabse badi key likh lo.

**"Text keys hamesha safe hain."** Sirf separator ke saath. "1" + "12" aur "11" + "2" dono "112" hain.

**"`unordered_map` hamesha `map` se tez hai."** Random data par haan, lagbhag 2 se 5 guna. Anti-hash test par plain wala hazaaron guna dheema hai. Jab tum safe hash nahi jod sakte, to `map` ya sorting zyaada safe choice hai.

**"Java `HashMap` slow ho hi nahi sakta."** `Integer`, `Long` ya `String` keys ke liye use har lookup O(n) tak nahi dhakela ja sakta, par boxing ise array se ab bhi kai guna dheema banati hai. 10^6 ya zyaada operations ke saath, iski jagah primitive array sort karne ki socho.
