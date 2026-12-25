Hostel warden har naye student ke liye ek nameplate paint karti hai. Paint ka paisa har character par lagta hai, isliye use har naam ki length chahiye.

C mein word `char` array mein rakha jaata hai, aur ek extra byte jiski value `0` hai, jise `'\0'` likhte hain, batata hai ki word kahan khatam hua. Ek hi array mein ek ke baad ek naam aate hain, isliye **kisi purane lambe naam ke letters `'\0'` ke baad pade reh sakte hain**.

**Function `int name_length(const char *s)` likho.** Ye `s` ke pehle `'\0'` se pehle ke characters ki ginti return karta hai. Array par chal kar khud nikalo.

Function ke aas paas ka program likha hua hai: wo naam padhta hai aur jo tumhara function return kare wo print karta hai.
