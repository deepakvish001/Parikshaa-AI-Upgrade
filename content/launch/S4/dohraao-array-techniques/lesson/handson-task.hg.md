Kota ke ek hostel ke study room ki light mains bijli par chalti hai. Warden n ghante ek string me likhta hai: `1` matlab bijli thi, `0` matlab power cut. Ek inverter ek stretch me zyada se zyada k power-cut ghante sambhaal sakta hai. **Ghanton ke us sabse lambe stretch ki length print karo jisme room roshan rehta hai**, yaani zyada se zyada k zeros wala sabse lamba stretch.

Pehli line me `n` aur `k` hain (1 ≤ n ≤ 2·10^5, 0 ≤ k ≤ n). Doosri line `n` characters ki string hai, har ek `0` ya `1`. 1 number print karo. Agar har ghanta cut hai aur k = 0, to 0 print karo.

`n = 10`, `k = 2` aur `1101001110` ke liye ghante 4 se 9 me `100111` hai: 2 cuts, length 6. Isse lamba koi stretch 2 ya kam cuts wala nahi, to 6 print karo. `n = 8`, `k = 0` aur `11011110` ke liye bina cut ka sabse lamba stretch ghante 4 se 7 hai, to 4 print karo.

Brute force har shuruaat aur ant try karta hai: O(n²), 2·10^5 ke liye bahut dheema. Starter input padhta hai aur `best` print karta hai; window bharo.
