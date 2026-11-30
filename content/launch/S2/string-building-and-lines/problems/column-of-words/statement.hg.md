Sunrise Public School me board exam ka hafta hai. Hall 3 me Mr. Dsouza seating plan bench-dar-bench likhte hain: har bench ki ek line, jisme us par baithe students ke naam **khidki ki taraf** se hain. Saari benches bhari nahi hain, isliye ek bench par 1 naam aur agli par 5 ho sakte hain. Wo tez type karte hain, isliye do naamon ke beech **ek se zyada space** ho sakte hain, aur line ke shuru ya end me bhi spaces.

Attendance sheet ke liye unhe plan **seat ke hisaab se** chahiye: pehle har bench ki seat 1 wale sab, phir seat 2 wale sab, aur aise hi.

`m` ko ek bench par sabse zyada naamon ki ginti maano. **`m` lines print karo: line `j` me har us bench ka `j`-va naam jisme wo ho, bench ke kram me, do naamon ke beech ek space.** Jis bench me `j` se kam naam hain, wo line `j` par bas chhoot jaati hai.

Function `columns(lines)` likho. Ise lines ki list milti hai aur ye poora output ek string ki tarah lautata hai, jisme output ki har line new line par khatam ho. Iske aas-paas ka program lines padhta hai aur tumhara function jo lautaye use ek baar print karta hai.

Har line **poori** padho (C++ me `getline`, `n` wali line khatam karne ke baad; Java me `BufferedReader.readLine`), aur use `stringstream` ya `StringTokenizer` se words me todo. `split(" ")` use mat karo: do spaces ek saath hon to wo khaali words banata hai.

Ek bench ki line bahut lambi ho sakti hai jabki hazaaron baaki benches par ek naam ho. 2 naamon wali line ka kharch lagbhag 2 steps hona chahiye, `m` steps nahi.
