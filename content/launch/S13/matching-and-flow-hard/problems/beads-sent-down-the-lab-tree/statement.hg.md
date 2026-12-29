**Saari `n` laboratories me milakar zyada se zyada kitne beads use ho sakte hain, batao.** Laboratories ek tree hain jiska head `1` hai; har doosri laboratory `i`, `boss_i` ko report karti hai. `x`, `v` ke **neeche** hai agar `x` se boss, boss ke boss, aise chalkar `v` tak pahunchte ho.

Laboratory `v` `make_v` beads banati hai aur zyada se zyada `need_v` use kar sakti hai. Beads sirf neeche jaate hain: `v` apne neeche ki **har** laboratory ko zyada se zyada `lane_v` beads bhej sakti hai, sirf seedhe report karne walon ko nahi. Yaani `v` se neeche ki har laboratory tak ek lane hai, `lane_v` tak.

Laboratory apne aur mile beads use kar sakti hai, aur mile beads aage neeche bhej sakti hai. Bina use ke beads bach jaate hain.

`mostBeads(n, boss, make, need, lane)` likho (Python aur C me: `most_beads`) jo ye number lautaye.
