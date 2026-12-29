Goods train ke runs ko us **weekday se group karo jis din train nikli**.

**`weekday_report(df)` likho.** `df` me text columns `left` aur `reached` hain, dono `YYYY-MM-DD HH:MM` form me. Ek run kuch minute ka bhi ho sakta hai aur kai dino ka bhi.

Jis weekday par kam se kam ek run ho, uske liye `(day, runs, longest)` do: din `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat` ya `Sun`, runs ki ginti, aur us weekday ka sabse lamba run time **minutes** me.

**List return karo** week ke order me, `Mon` sabse pehle.
