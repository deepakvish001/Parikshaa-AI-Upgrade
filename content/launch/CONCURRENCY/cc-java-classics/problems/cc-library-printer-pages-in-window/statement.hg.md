Library ka ek hi printer `window` milliseconds ke kisi bhi hisse mein zyada se zyada `limit` pages chhaap sakta hai. Kai students ek hi pal "print" dabate hain, har ek apne thread par. Time ek `Clock` se aata hai jo diya gaya hai, aur manzoor requests ek `Book` mein likhi jaati hain jo di gayi hai.

**Class `PageLimiter` likho**, `PageLimiter(int limit, long window, Clock clock, Book book)` aur `boolean allow(int pages)` ke saath.

`now = clock.now()` ke waqt, time `s` par likhi request tab tak ginti mein hai jab tak `now - s < window`. Har call pehle book se wo saari requests hataati hai jo ab ginti mein nahi. Phir agar book ke pages mein `pages` jodne par `limit` se zyada na ho to `(now, pages)` likhti hai aur `true` deti hai. Warna `false` deti hai aur kuch nahi likhti.

`Book` requests ko sabse purani pehle rakhti hai: `isEmpty()`, `oldestTime()`, `dropOldest()`, `add(time, pages)` aur `pages()`, yaani usme likhe pages ka jod. Book limit ki raksha **nahi** karti: aapki class ko karni hai, chahe kitne bhi threads ek saath `allow` call karen. Book mein likhna dheema ho sakta hai.
