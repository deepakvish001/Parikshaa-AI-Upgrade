Submit kiya aur TLE aaya. Random cheezein badalne se shuru mat karo. Is kram me kaam karo.

1. **Hot loop dhoondho.** Ye wo code hai jo sabse zyada baar chalta hai, aam taur par sabse gehra loop. Gino ki sabse bade n par wo kitni baar chalta hai.
2. **Pehle complexity class ghatao.** Agar wo ginti 10^10 hai, to koi chhota sudhaar kaam nahi aayega. Behtar algorithm chahiye. Aam chaalein: range ko baar-baar jodne ki jagah prefix-sum array, har pair check karne ki jagah sorting aur binary search, list me dhoondhne ki jagah hash set.
3. **Phir constants kaato.** Jab ginti pehle se 10^8 ke paas ho, tab ye madad karte hain:
   - **Fast I/O.** C++ me `ios::sync_with_stdio(false); cin.tie(nullptr);` aur `endl` ki jagah `'\n'`, kyunki `endl` har baar output flush karta hai. Java me `Scanner` ki jagah `BufferedReader`, aur saare output ke liye 1 `StringBuilder` ya `PrintWriter`.
   - **Dobara hisaab mat karo.** Jab value badalti nahi, tab loop ke andar sort, power function ya `strlen` mat bulao. Use ek baar, loop se pehle nikaalo.
   - **Hot loop me bhaari containers se bacho.** Jab values chhoti hon, to value se index hone wala array `map` se kaafi tez hai. Java me `ArrayList<Integer>` aur `HashMap<Integer, Integer>` har number ko box karte hain; jahan ho sake `int[]` lo.
4. **Worst case test karo, sample nahi.** Sabse bada input banao, jaise 2 · 10^5 numbers, aur apni machine par chalao.

> **Note:** Step 2 hi lagbhag hamesha asli ilaaj hai. Fast I/O 1.5 second ko 0.8 second bana sakta hai. 100 second ko 1 nahi bana sakta.
