**Write the method `static void shoot(Vessel[] vessels, int[] need, Runnable dish)`.** It takes every vessel listed in `need` with `vessels[i].take()`, runs `dish.run()` once, and gives every one of those vessels back with `vessels[i].put()`. There are `m` vessels, `0` to `m-1`, and `k` cooks; a cook's `need` lists **2 or 3 vessels** in any order, and a vessel can be in only one cook's hands.

The rules:

- All cooks call `shoot` at the same time, each on an own thread, for `r` rounds. The program must **never get stuck**, whatever the slips say.
- While `dish` runs, the cook holds exactly the vessels of the slip, no other.
- Cooks whose slips share no vessel **must be able to cook at the same time**.
- `dish.run()` may throw a `RuntimeException` (the dish burnt). The vessels are still given back, and the exception still reaches the caller.

`take()` waits until the vessel is free. The program around your method is written for you. It first lets two cooks with no common vessel cook together and checks that they can. Then it runs the rounds, adding the dish's minutes to the use of every vessel on the slip.
