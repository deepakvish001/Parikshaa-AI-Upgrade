Hospital ki ek floor `r` rows aur `c` columns ka grid hai. Ward boy ko stretcher `S` se `T` tak le jaana hai. Ek move me wo upar, neeche, left ya right ek cell jaata hai.

- `.` khaali cell hai.
- `#` deewar hai. Usme ja nahi sakta.
- `D` band darwaza hai. Andar jaane ke liye wo use zabardasti khol sakta hai, par hospital ko ye bilkul pasand nahi.

**Pehle jitne ho sake utne kam band darwaze use karo. Aise saare raaston me sabse kam moves wala lo.** Har `D` cell me ghusna ek forced door gina jaata hai.

Function `stretcherRoute(grid)` likho (Python aur C me: `stretcher_route`) jo darwazon ki ginti aur moves ki ginti lautaye. Agar `T` tak pahunchna hi na ho sake, to `-1` print karo.
