Ek stock broker ke saath emergency call par sab ek hi message padh rahe hain: `gateway: login refused`, das minute mein 2,300 baar. Login team par sab baras rahe hain. Par sabse zyada baar aane wala error shayad hi kabhi wajah hota hai. Wo sirf wo jagah hai jahan sabse zyada log darwaza khatkhatate hain. Wajah ne ek line likhi thi, pehle, kisi aur service mein, aur wahan tak kisi ne scroll nahi kiya.

Tumhe milta hai:

- `calls`: har service ke liye un services ki list jinhe wo seedhe call karti hai, `{"gateway": ["login", "risk"], "login": ["vault"]}`. Jo service yahan key nahi hai wo kisi ko call nahi karti.
- `usual`: wo errors jo broker ke logs mein roz dikhte hain, service aur text ki jodiyan `["risk", "slow answer"]`. Unki lines har cheez se bahar rakho.
- `lines`: subah ki error lines time ke kram se, `{"at": "09:15:02", "service": "gateway", "text": "login refused"}`. Ek hi second ki lines kisi bhi kram mein ho sakti hain.
- `reach`: seconds ki ek ginti.

**Loudest error** service aur text ki wo jodi hai jiski sabse zyada lines hain. Do barabar hon to wo jiski pehli line list mein pehle hai.

**Ek line doosri line se aa sakti hai** agar dono baatein sach hon:

- doosri line usi service ki hai, ya aisi service ki jise ye service seedhe call karti hai;
- doosri line is line se baad ki nahi hai, aur zyada se zyada `reach` second pehle ki hai. Wahi second chalega, line list mein kahin bhi ho.

Loudest error ki **pehli** line se shuru karo. Har us line par jao jisse wo aa sakti hai, wahan se har us line par jisse wo aa sakti hain, aur aise hi aage.

**`first_cause(calls, usual, lines, reach)` likho.** `{"loudest": {"service": ..., "text": ..., "lines": ...}, "first": {"at": ..., "service": ..., "text": ...}}` return karo. `lines` yaani loudest error ki kitni lines hain. `first` un sab lines mein se jin tak tum pahunche, aur jahan se shuru kiya, wo line hai jiska time **sabse pehle** ka hai; time barabar ho to jo list mein pehle hai. Agar sirf usual errors hi hain, to `None` return karo.

`seconds_of("09:15:00")` starter mein diya hai.
