Film set par `limit` cameras hain. Ek shot ek job hai: aisa function jo promise return karta hai. Shot fail ho sakta hai aur dobara try ho sakta hai.

**Class `JobRunner` likho.** `new JobRunner(limit)` runner banata hai, aur `runner.add(job, tries)` us shot ka promise return karta hai.

- Ek waqt par zyada se zyada `limit` attempts chalte hain. Intezaar karne wale shots ek line mein khade hote hain, jo pehle aaya wo pehle.
- Camera khaali ho to shot turant shuru hota hai.
- Attempt tab fail hota hai jab uska promise reject ho, ya `job()` turant throw kare. Agar shot ke `tries` se kam attempts hue hain, to wo line ke **peeche** jaata hai; uske baad hi khaali camera line ke aage wale ko milta hai.
- `add` ka promise safal attempt ki value se resolve hota hai. Wo tabhi reject hota hai jab aakhri allowed attempt fail ho, usi attempt ke error ke saath.

Class ke aas paas ka program likha hua hai. Wo shots add karta hai aur chalte attempts ek ek karke khatam karta hai, isliye sach mein koi intezaar nahi hota.
