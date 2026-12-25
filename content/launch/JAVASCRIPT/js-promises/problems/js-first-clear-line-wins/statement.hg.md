Junction ek saath kai signal cabins se route maangta hai. Jo cabin sabse pehle jawab de, **haan ya na**, wahi faisla karta hai. Baaki sabko phir rukne ko kehna hota hai.

**Function `raceAndStop(runners)` likho.** Har runner ek object hai jisme property `job` (number ya promise) aur method `stop()` hai. Ek promise return karo jo **pehle** settle hone wale job jaisa settle ho: uski value se fulfil ya uske reason se reject. Number pehle se fulfilled gina jaata hai.

Jab aisa ho:

- **baaki har** runner par `runner.stop()` call karo, array ke order mein, **theek ek baar**. Winner par kabhi nahi.
- kuch `stop()` calls throw karti hain. Isse kuch nahi badalta: baakiyon ko phir bhi rokna hai.

Agar call ke waqt kai jobs pehle hi settled hain, to sabse chhoti position wala jeetta hai. Koi runner na ho to promise hamesha pending rehta hai aur kuch stop nahi hota.

`Promise.all`, `allSettled`, `race` ya `any` use mat karo: program unhe hata deta hai.
