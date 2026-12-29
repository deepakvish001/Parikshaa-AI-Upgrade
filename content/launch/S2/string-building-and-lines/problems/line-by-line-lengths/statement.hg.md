Tumhe `n` lines milti hain. **Har line ki length order me print karo, aur phir sabse lambi line khud print karo.** Kai lines ki length sabse badi aur barabar ho to unme se **pehli** print karo.

Line **khaali** ho sakti hai. Line me **spaces** kahin bhi ho sakte hain, shuru me bhi aur do ya zyada saath-saath, aur **har space** ek character **ginta** hai. Koi line space par khatam nahi hoti.

Function `buildReport(lines)` likho. Ise lines ki list milti hai aur ye poora output ek string ki tarah lautata hai, jisme output ki har line new line par khatam ho. Iske aas-paas ka program lines padhta hai aur tumhara function jo lautaye use ek baar print karta hai.

Har line **poori** padho: C++ me `getline` se (`cin >> n` ke baad us pehli line ka baaki hissa pehle khatam karna hoga), Java me `BufferedReader.readLine` se. `cin >> s` jaisa word reader khaali lines chhod deta hai aur spaces par ruk jaata hai.
