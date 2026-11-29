Har udaharan ek toote program se shuru hota hai. Theek kiya hua version code tabs me hai; use chalao.

**Udaharan 1: compile error.** Program ko `Cups: 4` chhapna hai. Line `cout << "Cups: " << cups << "\n"` ke aakhir me `;` nahi hai, isliye `g++` kehta hai `expected ';' before 'return'` (Java: `';' expected`). Hum line 6 padhte hain, chhoota `;` dekhte hain, jodte hain, aur dobara compile karte hain.

**Udaharan 2: runtime error.** `total` rupaye ka tiffin bill `people` me baanta jaata hai. Input `120 4 0` deta hai total 120, people 4 aur absent 0. Toota hua line tha `int share = total / absent;`. `absent` 0 hai, isliye C++ `Floating point exception` ke saath rukta hai aur Java `ArithmeticException: / by zero` ke saath. Sawaal "crash kaise rokun?" nahi, balki "ye value zero kyun hai?" hai. Hissa khane walon ka hai, isliye hum `people` se bhaag dete hain: 120 / 4 = 30.

**Udaharan 3: wrong answer.** Output `Name: Ishaan` aur phir `City: Pune` hona chahiye. Toote program ne city wali line pehle chhaapi. Koi error nahi dikhti; sirf Wrong Answer section ki milaan table ulat-pulat dikhati hai. Hum name wali line ko city wali line ke upar le jaate hain.

Har theek kiye program me input badlo aur chalane se pehle output ka andaaza lagao.
