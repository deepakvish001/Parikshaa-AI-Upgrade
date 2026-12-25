Ek goods yard likhta hai ki har train kab nikli aur kab pahunchi. Ek run kuch minute ka bhi ho sakta hai aur kai dino ka bhi.

**`weekday_report(df)` likho.** `df` mein text columns `left` aur `reached` hain, dono `YYYY-MM-DD HH:MM` form mein. Runs ko us **weekday ke hisaab se group karo jis din train nikli**. Jis weekday par kam se kam ek run ho, uske liye `(day, runs, longest)` return karo: din `Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat` ya `Sun`, runs ki ginti, aur us weekday ka sabse lamba run time **minutes** mein.

List week ke order mein do, `Mon` sabse pehle.
