Log mein sabse zyada baar aane wale error se shuru karo aur us sabse pehli line tak jao jo uski wajah ho sakti hai.

Ek stock broker ke yahan sab `gateway: login refused` padh rahe hain, das minute mein 2,300 baar, aur login team ko dosh dete hain. Par sabse zyada aane wala error shayad hi kabhi wajah hota hai.

**`first_cause(calls, usual, lines, reach)` likho.**

- `calls`: har service jin services ko seedhe call karti hai, `{"gateway": ["login", "risk"], "login": ["vault"]}`. Jo service key nahi hai wo kisi ko call nahi karti.
- `usual`: roz ke errors, service aur text ki jodiyan `["risk", "slow answer"]`. Unki lines ko poori tarah chhod do.
- `lines`: error lines time ke kram se, `{"at": "09:15:02", "service": "gateway", "text": "login refused"}`. Ek hi second ki lines kisi bhi kram mein ho sakti hain.
- `reach`: seconds ki ek ginti.

**Niyam**

1. **Loudest error** service aur text ki wo jodi hai jiski sabse zyada lines hain. Barabar hon to wo jiski pehli line list mein pehle hai.
2. **Ek line doosri line se aa sakti hai** agar doosri usi service ki ho, ya aisi service ki jise ye seedhe call karti hai. Wo zyada se zyada `reach` second pehle ki ho. Wahi second chalega, line list mein kahin bhi ho; baad ki nahi.
3. Loudest error ki **pehli** line se shuru karo. Har us line par jao jisse wo aa sakti hai, phir unse aage, aur aise hi.

`{"loudest": {"service": ..., "text": ..., "lines": ...}, "first": {"at": ..., "service": ..., "text": ...}}` **return karo**. Yahan `lines` loudest error ki lines ki ginti hai. `first` shuru wali aur pahunchi hui saari lines mein **sabse pehle ke time** wali line hai; barabar ho to jo list mein pehle hai. Sirf usual errors hon to `None` return karo.

Starter mein `seconds_of("09:15:00")` diya hai.
