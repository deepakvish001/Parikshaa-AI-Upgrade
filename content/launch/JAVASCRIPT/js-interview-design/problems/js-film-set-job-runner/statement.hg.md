**Class `JobRunner` likho.** `new JobRunner(limit)` runner banata hai, aur `runner.add(job, tries)` us job ka promise return karta hai. Job ek aisa function hai jo promise return karta hai (camera ka shot).

- Ek waqt par zyada se zyada `limit` attempts chalte hain. Intezaar karne wale jobs ek line mein khade hote hain, jo pehle aaya wo pehle.
- Slot khaali ho to job turant shuru hota hai.
- Attempt tab fail hota hai jab uska promise reject ho, ya `job()` turant throw kare. Agar job ke `tries` se kam attempts hue hain, to wo line ke **peeche** jaata hai; uske baad hi khaali slot line ke aage wale ko milta hai.
- `add` ka promise safal attempt ki value se resolve hota hai. Wo tabhi reject hota hai jab aakhri allowed attempt fail ho, usi attempt ke error ke saath.

Class ke aas paas ka program likha hua hai. Wo jobs add karta hai aur chalte attempts ek ek karke khatam karta hai, isliye sach mein koi intezaar nahi hota.
