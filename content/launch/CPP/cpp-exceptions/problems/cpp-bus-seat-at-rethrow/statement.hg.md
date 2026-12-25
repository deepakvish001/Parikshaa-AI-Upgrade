Ek bus mein seats ki `r` rows hain. Har row ek string hai: `.` free seat, `x` li hui, `#` tooti hui. Rows ki length alag ho sakti hai. Conductor har bigdi request ginta hai, aur office ko phir bhi **bilkul sahi** pata chalna chahiye ki kya bigda.

**Do functions likho.**

`char seatAt(const vector<string>& bus, int row, int seat)` seat ka character return karta hai (`row` aur `seat` 1 se shuru).
- Aisi row ya us row mein aisi seat na ho to ye `std::out_of_range` throw karta hai (jo class `at()` throw karta hai).
- Seat tooti ho to ye `std::invalid_argument` throw karta hai.

`void runLogged(const function<void()>& job, int& faults)` `job` chalata hai. Agar `job` **kuch bhi** throw kare to ye `faults` mein 1 jodta hai aur wahi exception, apne type ke saath, caller tak jaane deta hai.

Functions ke aas paas ka program likha hua hai. Wo har request `runLogged` se chalata hai, jo bahar aaye use pakadta hai aur type ke hisaab se line print karta hai. Ant mein wo `faults` print karta hai.
