Hostel mess mein kai waiters ek chhote rack par orders rakhte hain, aur kai cooks unhe uthate hain. Rack ek `queue.Queue` hai jisme thode hi orders aate hain.

**`serve_all(waiters, cooks, q, cook)` likho.** `waiters` order lists ki list hai; har order ek integer hai.

- Har waiter ek thread hai jo apne orders `q` mein ek ek karke daalta hai.
- `cooks` threads `q` se orders lete hain aur har ek ke liye `cook(order)` call karte hain.
- Negative order ban nahi sakta: `cook` `ValueError` raise karta hai. Wo cook agle order par lag jaata hai.
- `q` se li gayi **har** item ke liye `q.task_done()` ek baar call karo.

Jitne orders par exception aayi, wo ginti return karo. Return karte waqt har order `cook` ko theek ek baar mil chuka ho, `q.unfinished_tasks` `0` ho, aur tumhare saare threads khatam ho chuke hon. Jo program kabhi aage nahi badh sakta wo `STUCK` print karta hai.
