Nashik ka ek school half-yearly exams ke baad merit list lagata hai. Zyada marks wale students pehle aate hain. **Barabar marks wale students wahi order rakhte hain jisme wo input me aate hain**, yaani roll order. Clerk list ko insertion sort se sort karta hai aur ye bhi jaanna chahta hai ki isme kitna kaam laga. **Merit list print karo, phir insertion sort ke kiye single shifts ki ginti.**

Input me 1 line par n hai, phir n lines, har ek me naam aur marks, 1 space se alag. 1 ≤ n ≤ 2000, marks 0 se 100 tak integers hain, aur naam 1 se 12 lowercase letters ya digits ka hai; 2 students ka naam same ho sakta hai. Merit order me n lines print karo, har ek me naam aur marks, aur phir shifts ki ginti wali 1 line.

Ek shift 1 student ko key ke paar 1 place daayen le jaati hai. Insertion sort se sort karo, sabse zyada marks pehle: key har us student ke paar baayen shift hoti hai jiske marks **kam** hain, aur barabar ya zyada marks wale student par rukti hai.

5 students `asha 72`, `bilal 85`, `chitra 72`, `dev 91`, `esha 85` ke liye 5 lines par `dev 91`, `bilal 85`, `esha 85`, `asha 72`, `chitra 72` print karo, phir `6`: bilal asha ke paar shift hota hai (1), chitra kisi ke paar nahi (0), dev 3 ke paar, aur esha chitra aur asha ke paar (2).

Shift karte waqt har student ka naam aur marks saath rakho. `<=` nahi, `<` use karo, warna barabar marks wale students jagah badal lenge. n = 2000 ke liye shifts 1999000 tak ja sakte hain, jo `int` me abhi bhi samaata hai, par starter phir bhi `long long` use karta hai. Starter input padhta hai; us line ko badlo jo sirf shifts print karti hai.
