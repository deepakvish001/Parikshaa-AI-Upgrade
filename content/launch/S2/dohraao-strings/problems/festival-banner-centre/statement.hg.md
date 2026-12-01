Vadodara ke Navratri mela ke gate par ek lamba LED board hai. Use Pooja chalati hai. Board ek baar me text ki ek line dikhata hai, aur har line ko theek `w` columns bharne hain. Khaali columns `*` se bhare jaate hain.

Pooja chahti hai ki har line board ke **beech** me ho. Isliye stars dono taraf jitna ho sake barabar baante jaate hain. Jab stars ki ginti **odd** ho, to ek extra star **right** side par jaata hai.

Jaise, `w = 11` ke saath line `SALE 50%` (8 characters, space bhi ginta hai) ko 3 stars chahiye: 1 left par aur 2 right par, to board `*SALE 50%**` dikhata hai.

**Har line ko `w` columns ke beech me print karo, padding ke liye `*` ke saath.**

Text ki har line poori line ki tarah padhi jaati hai: uske andar spaces ho sakte hain, aur har space rehta hai. Koi line space se shuru ya khatam nahi hoti, aur kabhi `w` se lambi nahi hoti. Agar line theek `w` characters lambi hai, to wo bina stars ke print hoti hai.

Starter code sirf dhaancha deta hai. Padhna, hal karna aur print karna tum khud likhte ho.
