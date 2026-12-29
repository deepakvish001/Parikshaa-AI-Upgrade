`interface ScoreRule { int score(int[] points); }` implement karne wali teen classes likho, ek team ke `k` judges ke points ke liye. Points negative ho sakte hain.

- `SumAll` saare points jodta hai.
- `DropLowest` **ek** sabse kam point chhod kar sab jodta hai. Ek judge ho to score `0`.
- `TopTwice` saare points jodta hai aur sabse bada ek baar aur.

Rule array ko na badle. Program ek current rule rakhta hai, shuru mein `SumAll`, jo kabhi bhi badal sakta hai. Har team ke baad wo score aur array se pehle judge ka point print karta hai.
