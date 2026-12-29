**`async def run_day(q, rounds, w, shelve, report)` likho** jo `w` helpers se, `asyncio.Queue` `q` se lekar, `b` rounds mein lauti books shelves par rakhe. Book ek number hai: uska shelf number, ya phati ho to shelf number ka minus.

- `w` helpers shuru karo jo ek saath kaam karein. Helper `q` se book leta hai aur `await shelve(book)` karta hai. Phati book par `shelve` `Torn` raise karta hai; helper kuch nahi ginta aur **kaam karta rehta hai**.
- `rounds` ki har list ke liye, order mein: uski books `q` mein daalo, **sab ke poora hone** tak ruko, phir `report()` ek baar bulao.
- Aakhri round ke baad `q` mein har helper ke liye ek `None` daalo. Jo helper `None` uthata hai wo ghar jaata hai. Saare helpers ke ghar jaane ke baad hi return karo.
- `q` se uthaye har item ke liye `q.task_done()` theek ek baar bulao, `None` ke liye bhi.

Function ke aas paas ka program ginta hai ki queue aur shelves ke saath kya hua.
