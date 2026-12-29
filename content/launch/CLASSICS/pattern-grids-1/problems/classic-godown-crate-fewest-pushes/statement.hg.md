Ek bhaari peti ko kam se kam pushes me loading bay tak dhakelo. Floor ek grid hai: `#` deewar hai, `.` khaali floor, `S` par worker khada hai, `B` peti hai aur `T` loading bay. `S`, `B` aur `T` ke neeche saadha floor hi hai.

Worker ek baar me ek cell upar, neeche, left ya right chalta hai. Wo deewar me nahi ja sakta, peti ke aar paar nahi chal sakta aur grid se bahar nahi ja sakta. Agar wo peti ke bagal me ho aur peti wale cell me kadam rakhe, to peti usi direction me ek cell aage sarak jaati hai. Ye ek **push** hai, jo tabhi ho sakta hai jab agla cell grid ke andar ho aur deewar na ho. Peti ko kheencha nahi ja sakta.

**Peti ko `T` tak pahunchane ke kam se kam pushes batao.** Sirf pushes gine jaate hain, chalna nahi. Worker aakhir me kahin bhi ho sakta hai. Agar peti `T` tak kabhi nahi pahunch sakti, to jawab `-1` hai.

Function `fewestPushes(grid)` likho (Python aur C me: `fewest_pushes`).
