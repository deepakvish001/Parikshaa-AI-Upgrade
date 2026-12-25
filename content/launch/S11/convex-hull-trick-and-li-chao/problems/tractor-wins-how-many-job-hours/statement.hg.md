Kataai ka season hai aur `n` tractor maalikon ne apne rate card laga diye hain. Tractor `i` ek call-out fee `fee[i]` leta hai aur phir har ghante ke `rate[i]` rupaye, yaani `h` ghante ke kaam ki keemat `fee[i] + rate[i] * h` hai.

Co-operative ko pata hai ki kaam `1` se `H` tak kisi bhi poore ghante ka ho sakta hai. Har lambai ke liye wo **sabse sasta** tractor book karti hai. Agar kai tractor sabse saste hain, to kaam **chhote hourly rate** wale ko milta hai. Agar rate bhi barabar hain, to **chhote number** wale ko.

**Har tractor ke liye batao ki `H` me se kitni lambai ke kaam use milte hain.** Kisi tractor ko ek bhi na mile, aisa ho sakta hai.

Function `hoursWon(n, H, fee, rate)` likho (Python aur C me: `hours_won`) jo ye `n` counts lautaye.
