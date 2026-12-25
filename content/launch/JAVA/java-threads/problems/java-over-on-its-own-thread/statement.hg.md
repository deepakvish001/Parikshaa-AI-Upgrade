Ek cricket club apna practice match over by over score karta hai. Har over ko board par **apne alag thread** se jodna hai.

**Class `OverJob` aur method `playOnThread` likho.**

- `OverJob` `Runnable` implement karta hai. `new OverJob(balls, board)` ek over yaad rakhta hai. Uska `run()` `balls` par chalta hai: value `-1` matlab wicket, to `board.wicket()` call karo; koi aur value runs hai, to `board.addRuns(value)` call karo.
- `static void playOnThread(Runnable job, String name)` `job` ko **`name` naam wale naye thread** par chalata hai, aur tabhi return karta hai jab wo thread khatam ho jaaye.

Tumhare code ke aas paas ka program likha hua hai. Wo tumhara job `playOnThread` ko `over-1`, `over-2` wagairah naam ke saath deta hai. Har call ke turant baad wo kaam karne wale thread ka naam, aur board par runs aur wickets print karta hai.
