Cycle stands wali company ka 7 mein se step 5. Har subah kuch stands par bahut zyada cycles hoti hain aur kuch par ek bhi nahi. Ab ek agent ek stand se doosre stand tak moves propose karega. Van chalane wala Farid har ek par haan ya na kehta hai. Usse do vaade kiye gaye hain: uski haan ke bina kuch nahi likha jaata, aur jo likha jaata hai wo theek wahi hai jo usne dekha.

Step 1 se 3 starter mein ready hain aur board bhar chuke hain. Agent ka model, Farid aur board program khud ban jaata hai. **`run_agent(planner, board, person, today)` likho.**

`planner.next(results)` agent ka agla move deta hai; `results` ab tak ke results ki list hai. Ise zyada se zyada **8** baar call karo. Moves ye hain:

- `{"do": "say", "text": ...}`: agent ka kaam khatam. `{"status": "done", "text": text, "results": results}` return karo, usi `text` ke saath.
- `{"do": "look", "stand": ...}`: result `{"card": ...}` hai, wahi jo `board.read(stand)` deta hai, card na ho to `None`.
- `{"do": "move", "from": a, "to": b, "cycles": n}`: neeche dekho.
- koi aur `do`: result `{"error": "unknown"}` hai.

`say` ke alawa har move ek result jodta hai. 8va move `say` na ho to `{"status": "stopped", "text": None, "results": results}` return karo.

**Cycles ka move.** Dono cards padho aur isi kram mein check karo; pehli galti hi result hai, aur Farid se poochha nahi jaata:

1. `{"error": "bad"}`: kisi stand ka card nahi hai, `a` aur `b` same hain, ya `n` 1 ya usse bada poora number nahi hai (models `"4"` ya `None` bhi bhejte hain).
2. `{"error": "not allowed"}`: `b` `open` nahi hai, uska `valid_till` hai hi nahi, ya `valid_till` `today` se pehle ka hai. Stand se cycles hamesha ja sakti hain.
3. `{"error": "limit"}`: `a` ke paas `n` se kam cycles hain, ya `b` par uske `allowed` se zyada ho jaayengi.
4. `{"error": "refused"}`: Farid isi run mein same `a`, `b` aur `n` ko pehle hi na keh chuka hai.

Phir dono lines ke saath poochho, stand, pehle ki cycles aur baad ki cycles: `person.ask([[a, 20, 14], [b, 5, 11]])` `True` ya `False` deta hai. Na ka result `{"error": "refused"}` hai. Farid ko time lagta hai, aur is beech doosre log cards badalte hain. Isliye haan ke baad dono cards dobara padho. Unmein se kisi par **kuch bhi** badla ho, `version` bhi, to kuch mat likho: result `{"error": "stale"}` hai, aur agent wahi baad mein phir propose kar sakta hai. Warna pehle `a` ki nayi `cycles` likho, phir `b` ki, `board.write(stand, {"cycles": ...}, version)` se, aur result `{"ok": lines}` hai, un lines ke saath jo Farid ne dekhi. Sahi version wala write yahan hamesha chalta hai.
