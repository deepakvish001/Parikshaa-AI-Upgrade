Ek agent chalao jo stands ke beech cycles ke moves propose karta hai, aur move tabhi likho jab insaan ne theek usi par haan kaha ho. **`run_agent(planner, board, person, today)` likho.**

Ye 7 me se step 5 hai. Har subah kuch stands par bahut zyada cycles hoti hain aur kuch par ek bhi nahi. Van chalane wala Farid har move par haan ya na kehta hai. Step 1 se 3 starter me ready hain aur board bhar chuke hain. Agent ka model, Farid aur board program khud ban jaata hai.

`planner.next(results)` agent ka agla move deta hai; `results` ab tak ke results ki list hai. Ise zyada se zyada **8** baar call karo. Moves ye hain:

- `{"do": "say", "text": ...}`: agent ka kaam khatam. `{"status": "done", "text": text, "results": results}` return karo, usi `text` ke saath.
- `{"do": "look", "stand": ...}`: result `{"card": ...}` hai, wahi jo `board.read(stand)` deta hai, card na ho to `None`.
- `{"do": "move", "from": a, "to": b, "cycles": n}`: neeche dekho.
- koi aur `do`: result `{"error": "unknown"}` hai.

`say` ke alawa har move ek result jodta hai. 8va move `say` na ho to `{"status": "stopped", "text": None, "results": results}` return karo.

**Cycles ka move.** Dono cards padho aur isi kram me check karo; pehli galti hi result hai, aur Farid se poochha nahi jaata:

1. `{"error": "bad"}`: kisi stand ka card nahi hai, `a` aur `b` same hain, ya `n` 1 ya usse bada poora number nahi hai (models `"4"` ya `None` bhi bhejte hain).
2. `{"error": "not allowed"}`: `b` `open` nahi hai, uska `valid_till` hai hi nahi, ya `valid_till` `today` se pehle ka hai. Stand se cycles hamesha ja sakti hain.
3. `{"error": "limit"}`: `a` ke paas `n` se kam cycles hain, ya `b` par uske `allowed` se zyada ho jaayengi.
4. `{"error": "refused"}`: Farid isi run me same `a`, `b` aur `n` ko pehle hi na keh chuka hai.

**Phir Farid se poochho**, dono lines ke saath, stand, pehle ki cycles aur baad ki cycles: `person.ask([[a, 20, 14], [b, 5, 11]])` `True` ya `False` deta hai.

- Na ka result `{"error": "refused"}` hai.
- Haan ke baad dono cards dobara padho, kyunki is beech doosre log cards badalte hain. Unme se kisi par **kuch bhi** badla ho, `version` bhi, to kuch mat likho: result `{"error": "stale"}` hai, aur agent wahi baad me phir propose kar sakta hai.
- Warna pehle `a` ki nayi `cycles` likho, phir `b` ki, `board.write(stand, {"cycles": ...}, version)` se. Result `{"ok": lines}` hai, un lines ke saath jo Farid ne dekhi. Sahi version wala write yahan hamesha chalta hai.
