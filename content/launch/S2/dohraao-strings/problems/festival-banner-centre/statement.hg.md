Tumhe text ki kuch lines aur `w` columns ki board width milti hai. Har line ko board ke **beech** me print karo, taaki wo theek `w` columns bhare aur khaali columns me `*` ho.

Stars dono taraf jitna ho sake barabar baante jaate hain. Stars ki ginti **odd** ho to ek extra star **right** taraf jaata hai.

Jaise, `w = 11` ke saath line `SALE 50%` (8 characters, space bhi ginta hai) ko 3 stars chahiye: 1 left par aur 2 right par, to board `*SALE 50%**` dikhata hai.

**Har line ko `w` columns ke beech me print karo, padding ke liye `*` ke saath.**

Text ki har line poori line ki tarah padhi jaati hai: uske andar spaces ho sakte hain, aur har space rehta hai. Koi line space se shuru ya khatam nahi hoti, aur kabhi `w` se lambi nahi hoti. Agar line theek `w` characters lambi hai, to wo bina stars ke print hoti hai.

Starter code sirf dhaancha deta hai. Padhna, hal karna aur print karna tum khud likhte ho.
