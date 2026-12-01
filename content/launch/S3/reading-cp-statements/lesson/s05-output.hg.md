Judge aapka output ek niyam se jaanchta hai. 5 cheezein dekho:

- **YES/NO.** "Print each letter in any case" ka matlab `YES`, `yes` aur `yEs` sab pass. Warna shabd bilkul waisa chhapo jaisa dikhaaya hai.
- **Impossible par -1.** Impossible case pehle dhoondho; ise bhoolna classic WA hai.
- **"If there are several answers, print any."** Ek **special checker** jaanchta hai ki aapka jawab shartein poori karta hai ya nahi. Aapka output sample se alag hokar bhi Accepted ho sakta hai. Jawab saabit karo; sample copy mat karo.
- **Modulo 10^9 + 7.** 1000000007 se bhaag ke baad bacha remainder chhapo, aur use kaam ke dauraan lo, warna numbers pehle hi overflow ho jaate hain.
- **Layout.** Aam taur par har test ki 1 line. Checkers tokens milaate hain, to aakhri extra space chalta hai; chhoota number nahi.

> **Note:** "Absolute or relative error at most 10^-6" ka matlab: point ke baad kaafi digits chhapo, jaise 9.
