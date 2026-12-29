Hall 3 me tumhe kuch lines milti hain, har bench ki ek, jisme window side se us bench ke naam hain. Ek bench par 1 naam aur agli par 5 ho sakte hain. Do naamon ke beech **ek se zyada spaces** ho sakte hain, aur line ke shuru ya end me bhi. Naam **seat ke hisaab se** print karo: pehle har bench ki seat 1 wale, phir seat 2, aise aage.

`m` ko ek bench par sabse zyada naamon ki ginti maano. **`m` lines print karo: line `j` me har us bench ka `j`-va naam jisme wo ho, bench ke kram me, do naamon ke beech ek space.** Jis bench me `j` se kam naam hain, wo line `j` par bas chhoot jaati hai.

Function `columns(lines)` likho. Ise lines ki list milti hai aur ye poora output ek string ki tarah lautata hai, jisme output ki har line new line par khatam ho. Iske aas-paas ka program lines padhta hai aur tumhara function jo lautaye use ek baar print karta hai.

Har line **poori** padho (C++ me `getline`, `n` wali line khatam karne ke baad; Java me `BufferedReader.readLine`), aur use `stringstream` ya `StringTokenizer` se words me todo. `split(" ")` use mat karo: do spaces ek saath hon to wo khaali words banata hai.

Ek bench ki line bahut lambi ho sakti hai jabki hazaaron baaki benches par ek naam ho. 2 naamon wali line ka kharch lagbhag 2 steps hona chahiye, `m` steps nahi.
