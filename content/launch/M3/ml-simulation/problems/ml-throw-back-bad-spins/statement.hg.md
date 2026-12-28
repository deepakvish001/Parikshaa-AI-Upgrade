Ek game designer ke paas saada spinner hai: wo $a$ se $b$ tak kahin bhi rukta hai, har jagah ka chance barabar. Use chahiye ki kuch jagah doosron se zyada baar aayen. Kitni zyada, ye ek **weight curve** batati hai, ek polynomial jo is range mein kabhi negative nahi hota:

$$w(x) = c_0 + c_1 x + c_2 x^2 + \dots$$

Jis jagah ka weight dugna hai, wo dugni baar aani chahiye. Curve scale nahi ki gayi hai: uske neeche ka area 1 hona zaroori nahi.

Wo curve ke upar height $L$ par ek seedha **lid** (dhakkan) rakhti hai. Har spin ko do random numbers milte hain, $u$ aur $v$, dono 0 se 1 tak. Pehla jagah deta hai, doosra lid ke neeche ek height:

$$x = a + (b - a) \cdot u, \qquad h = L \cdot v$$

Agar $h < w(x)$ hai, to spin **rakha** jaata hai. Nahi to wapas phenk diya jaata hai.

**`keep_spins(coef, a, b, lid, u, v)` likho.** `coef` 1-D array hai jisme $c_0$ pehle hai; `u` aur `v` ek hi lambai $n$ ke 1-D arrays hain. Teen cheezein return karo:

- `kept`: rakhi hui jagahon $x$ ka 1-D array, spins ke order mein;
- `rate`: rakhe hue spins, saare $n$ spins se divide;
- `total`: weight curve ke neeche ka area, jaisa ye spins andaza dete hain. Lid ke neeche ke box ka area $L \cdot (b - a)$ hai, aur uska kitna hissa curve ke neeche hai, iska andaza `rate` hai.

Zyada neecha lid game bigaad deta hai. Agar **kisi bhi** spin ki jagah par, rakha ho ya nahi, $w(x) > L$ ho, to iske badle `None` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
