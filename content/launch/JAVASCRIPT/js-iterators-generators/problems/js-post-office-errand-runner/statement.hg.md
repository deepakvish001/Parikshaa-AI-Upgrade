Ek post office mein har kaam ek generator hai. Kaam khud office ka register nahi dekh sakta. Wo ek request `yield` karta hai aur jawab ka intezaar karta hai.

**Function `run(job, lookup)` likho.** Wo generator `job` ko ant tak chalata hai aur jo job return kare wahi return karta hai. Job teen tarah ki request yield karta hai:

- object `{ ask: key }`: `lookup(key)` call karo aur jawab job mein wapas bhejo. `lookup` throw kare to wahi error job ke andar, uske `yield` par, throw karo.
- generator (uske paas `next` method hai): use alag job ki tarah, inhi niyamon se chalao, aur uski return value wapas bhejo. Wo error se khatam ho to wahi error job mein throw karo.
- object `{ stop: v }`: is job ko `job.return(v)` se khatam karo. Sirf yahi job rukta hai, use bulane wala nahi.

Job error catch karke aage badh sakta hai. Wo rukte ya fail hote waqt `finally` block se dobara `yield` bhi kar sakta hai; aisi requests bhi baaki jaisi poori ki jaati hain. Jo error job catch nahi karta wo `run` se bahar jaata hai.
