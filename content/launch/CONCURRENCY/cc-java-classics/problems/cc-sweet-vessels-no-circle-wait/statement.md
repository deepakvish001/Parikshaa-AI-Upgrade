A festival kitchen has `m` big vessels, numbered `0` to `m-1`. There are `k` cooks. Each cook has a slip that lists the **2 or 3 vessels** needed for one dish, in the order the head halwai happened to write them. A vessel can be in only one cook's hands.

**Write the method `static void shoot(Vessel[] vessels, int[] need, Runnable dish)`.** It takes every vessel listed in `need` with `vessels[i].take()`, runs `dish.run()` once, and gives every one of those vessels back with `vessels[i].put()`.

The rules:

- All cooks call `shoot` at the same time, each on an own thread, for `r` rounds. The program must **never get stuck**, whatever the slips say.
- While `dish` runs, the cook holds exactly the vessels of the slip, no other.
- Cooks whose slips share no vessel **must be able to cook at the same time**.
- `dish.run()` may throw a `RuntimeException` (the dish burnt). The vessels are still given back, and the exception still reaches the caller.

`take()` waits until the vessel is free. The program around your method is written for you. It first lets two cooks with no common vessel cook together and checks that they can. Then it runs the rounds, adding the dish's minutes to the use of every vessel on the slip.
