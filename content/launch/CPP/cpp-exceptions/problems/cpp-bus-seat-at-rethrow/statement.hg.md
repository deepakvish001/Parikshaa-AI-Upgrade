Do functions likho: ek bus seat ka character return kare aur galat request par throw kare, doosra ek job chalaye, uska failure gine aur exception aage bhej de.

Bus `r` row strings ki list hai: `.` free seat, `x` li hui, `#` tooti hui. Rows ki length alag ho sakti hai.

`char seatAt(const vector<string>& bus, int row, int seat)` seat ka character return karta hai (`row` aur `seat` 1 se shuru).
- Aisi row ya us row mein aisi seat na ho: `std::out_of_range` throw karo (jo class `at()` throw karta hai).
- Seat tooti ho: `std::invalid_argument` throw karo.

`void runLogged(const function<void()>& job, int& faults)` `job` chalata hai. Agar `job` **kuch bhi** throw kare to `faults` mein 1 jodo aur **wahi exception, apne type ke saath**, caller tak jaane do.

Baaki likha hua hai: wo har request `runLogged` se chalata hai, pakdi gayi exception ke type ke hisaab se line print karta hai, aur ant mein `faults` print karta hai.
