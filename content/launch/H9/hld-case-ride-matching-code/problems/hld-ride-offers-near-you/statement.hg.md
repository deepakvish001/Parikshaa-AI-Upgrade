**Ek class `Matcher` likho jo har ride sabse paas ke free auto driver ko offer kare, ek baar me ek driver, jab tak koi haan na bole.**

Program `Matcher(reach, wait, fresh)` banata hai. Jagah metres me `x, y` hai, `now` poore seconds me hai aur kabhi peeche nahi jaata. Drivers aur rides numbers hain; rides ko maange jaane ke kram me 1, 2, 3, … number milte hain.

- `at(now, driver, x, y)`: driver ka phone apni jagah bhejta hai. Ye nayi jagah turant lagu hoti hai, chahe driver ke paas offer ya rider ho. Jo driver pehli baar dikhe, wo free hai.
- `ask(now, ride, x, y)`: ek nayi ride aur uski pickup jagah. Iske liye **offer banao**.
- `yes(now, driver, ride)`: agar is ride ka khula offer isi driver ke paas hai, to driver ride le leta hai: `True` lautao. Warna `False` lautao aur kuch mat badlo.
- `no(now, driver, ride)`: agar is ride ka khula offer isi driver ke paas hai, to offer khatam hota hai aur tum agla offer banate ho. Warna kuch mat badlo.
- `done(now, driver)`: driver ki ride poori hui aur driver phir free hai. Agar driver kisi ride par nahi hai, to kuch mat badlo.
- `tick(now)`: har second ke liye ek baar, us second ki baaki calls se pehle, call hota hai. `now - wait` par bana har khula offer khatam hota hai. Pehle wo saare khatam hote hain, phir tum in rides ke liye agla offer banate ho, sabse chhota ride number pehle.

**Offer banana.** Seedhi line me sabse paas ka wo driver chuno jo

1. pickup se zyada se zyada `reach` metre door ho,
2. apni aakhri jagah zyada se zyada `fresh` second pehle bhej chuka ho,
3. kisi ride par na ho aur uske paas koi khula offer na ho, aur
4. jise ye ride pehle kabhi offer na hui ho.

Do drivers barabar doori par hon to chhote number wala lo. Aisa koi driver na ho to ride band ho jaati hai aur phir kabhi offer nahi hoti.

`ask`, `no` aur `tick` apne banaye offers ki list lautate hain, kram me: `(ride, driver)` ke pairs, aur koi na mile to driver ki jagah `None`. Khaali list ka matlab: koi naya offer banana hi nahi tha.

5,000 drivers aur hazaaron searches ho sakti hain, isliye har search me sirf pickup ke paas ke drivers dekho.

**Java, C++ aur JavaScript me.**

- Java aur C++: `ask`, `no` aur `tick` `Offer` ki list lautate hain (`List<Offer>`, `vector<Offer>`), har ek me `ride` aur `driver`. Koi na mile to `driver` `0` hai.
- JavaScript: ye ek array lautate hain, jiska har item `{ ride, driver }` hai. Koi na mile to `driver` `null` hai.
