**Paanch tarah ki ball aur `Innings` class likho**, jo cricket ki ek innings rakhti hai aur ball wapas le sakti hai.

`Ball` class di hui hai. Wo paanch sawaalon ka jawab deti hai: `teamRuns()`, `batterRuns()` (jisne ball kheli us batter ke), `ran()` (batters kitni baar daude), `counts()` (kya ye over ki 6 balls mein se ek hai) aur `isOut()`. Tumhari kismein:

- `Hit(runs)`: team aur batter dono ko `runs`. 4 aur 6 par koi nahi daudta; baaki har number par utne hi daude.
- `Wide(ran)`: team ko `1 + ran`, batter ko kuch nahi; ginti nahi hoti.
- `NoBall(runs)`: `Hit(runs)` jaisi, par team ko 1 zyada aur ginti nahi hoti.
- `Byes(ran)`: team ko `ran`, batter ko kuch nahi.
- `Out()`: koi run nahi, ek batter out.

`Innings(players, overs, target)`: `players` batting order hai; pehla ball khelta hai, doosra doosre end par khada hai. Program apni list baad mein badal sakta hai; tumhari innings par asar na ho. `target` 0 matlab koi target nahi.

- `bowl(ball)` false deta hai aur kuch nahi badalta jab innings khatam ho chuki ho. Warna true deta hai aur isi kram mein karta hai:
  1. Runs jodo.
  2. `ran()` odd ho to batters end badalte hain.
  3. `isOut()` ho to jis batter ne ye ball **kheli** wo jaata hai, aur agla player us end par aata hai jahan wo batter ab khada hai.
  4. Ball over ki 6th gini hui ball thi to wo end badalte hain.
- `undo()` aakhri daali hui ball wapas leta hai, jaise wo kabhi hui hi nahi; koi ball na ho to false, warna true. Innings khatam hone ke baad bhi chalta hai.
- `result()`: inme se pehla jo sahi ho: `target` (runs kam se kam `target`), `all-out` (ek player bacha), `overs-done`, `playing`.
- `score()`: `47/3 6.2` jaisa text: runs, wickets, poore overs, is over ki balls.
- `batting()`: jo agli ball khelega uska naam, phir doosre ka. `all-out` ke baad sirf bacha hua player.
- `runsOf(player)`: naam order mein na ho to -1.
- `extras()`: team ke wo runs jo kisi batter ko nahi mile.

Program ke paas apni balls bhi hain. Python mein methods `team_runs`, `batter_runs`, `is_out` aur `runs_of` hain.
