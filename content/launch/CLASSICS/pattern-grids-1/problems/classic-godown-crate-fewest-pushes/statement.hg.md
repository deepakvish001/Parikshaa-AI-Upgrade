Harpal ek anaj ke godown me kaam karta hai. Floor ek grid hai: `#` boriyon ka dher (deewar) hai, `.` khaali floor hai, `S` par Harpal khada hai, `B` ek bhaari peti hai aur `T` loading bay hai. `S`, `B` aur `T` ke neeche saadha floor hi hai.

Harpal ek baar me ek cell upar, neeche, left ya right chalta hai. Wo deewar me nahi ja sakta, peti ke aar paar nahi chal sakta aur grid se bahar nahi ja sakta. Agar wo peti ke bagal me khada ho aur peti wale cell me kadam rakhe, to peti usi direction me ek cell aage sarak jaati hai. Ye ek **push** hai, aur ye tabhi ho sakta hai jab wo agla cell grid ke andar ho aur deewar na ho. Peti ko kheencha kabhi nahi ja sakta.

**Peti ko `T` tak pahunchane ke liye kam se kam kitne pushes chahiye, batao.** Chalna muft hai: sirf pushes gine jaate hain. Harpal aakhir me kahin bhi ho sakta hai. Agar peti `T` tak kabhi nahi pahunch sakti, to jawab `-1` hai.

Function `fewestPushes(grid)` likho (Python aur C me: `fewest_pushes`).
