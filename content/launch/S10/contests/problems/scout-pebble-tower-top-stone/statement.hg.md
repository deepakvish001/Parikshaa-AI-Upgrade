Bits ki row ke har hisse ke liye wo ek bit nikaalo jo baar baar padosiyon ka XOR lene ke baad bachti hai.

- `n` pebbles line me hain, har ek safed (`0`) ya kaala (`1`).
- Part `l..r` ke liye un pebbles ko tower ki neeche wali floor maano.
- Upar wali floor me ek pebble kam hota hai: har ek do padosiyon par baithta hai aur **theek tab kaala** hota hai jab un dono ke rang alag hon.
- Tab tak banao jab tak floor me ek pebble bache: wahi top pebble hai. `l = r` ho to wo pebble `l` hi hai.

`q` parts diye jaate hain. Row kabhi nahi badalti. **Har part ke top pebble ka rang batao.**

Function `topStones(n, row, parts)` likho (Python aur C me: `top_stones`) jo rang kram me, `0` aur `1` ki ek string me lautaye.
