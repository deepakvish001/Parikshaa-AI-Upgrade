Hostel mein night duty ke students ki list hai. List ka pehla student aaj raat duty par hai.

**`static void apply(List<String> duty, char op, long a, int b)` likho**, jo `duty` ko hi badalta hai:

- `F`: `a` raatein guzarti hain. Har raat pehla student list ke ant mein chala jaata hai.
- `K`: `a` raatein ulti cancel hoti hain. Har baar aakhri student aage aa jaata hai.
- `V`: poora order ulta ho jaata hai.
- `X`: position `a` aur `b` wale students (pehla `1` hai) jagah badalte hain.

`F` aur `K` mein `b` `0` hai; `V` mein dono `0`. `a` students ki ginti se bahut bada ho sakta hai.
